import type { CallExpression, Expression, Node as EstreeNode, Pattern, Program } from 'estree';
import type { Plugin } from 'unified';

import { isEstreeNode, JSX_FACTORIES } from './strip-tags';

/** The binding MDX's function-body output reads its components provider into. */
const MDX_PROVIDER = '_provideComponents';

/** The binding mdxish evaluates exports with, named so an author's own export can't shadow it. */
export const MDXISH_ANCHOR = '__mdxishAnchor';

const PROPS = '_anchorProps';

const identifier = (name: string): Expression => ({ type: 'Identifier', name });

const anchorFrom = (components: Expression): Expression => ({
  type: 'MemberExpression',
  object: components,
  property: { type: 'Identifier', name: 'a' },
  computed: false,
  optional: false,
});

const isCreateElement = (callee: CallExpression['callee']) =>
  callee.type === 'MemberExpression' &&
  callee.object.type === 'Identifier' &&
  callee.object.name === 'React' &&
  callee.property.type === 'Identifier' &&
  callee.property.name === 'createElement';

const hasRef = (props: CallExpression['arguments'][number]) =>
  props.type === 'ObjectExpression' &&
  props.properties.some(
    prop =>
      prop.type === 'Property' &&
      !prop.computed &&
      ((prop.key.type === 'Identifier' && prop.key.name === 'ref') ||
        (prop.key.type === 'Literal' && prop.key.value === 'ref')),
  );

/**
 * Matches a compiled literal `<a>`: `_jsx('a', …)` from MDX or `React.createElement('a', …)` from mdxish.
 *
 * Anchors with a `ref` are left alone because link components don't forward it.
 */
const isAnchorCall = (node: EstreeNode): node is CallExpression => {
  if (node.type !== 'CallExpression') return false;
  const { callee } = node;
  const isFactory = (callee.type === 'Identifier' && JSX_FACTORIES.has(callee.name)) || isCreateElement(callee);
  const [tag, props] = node.arguments;

  return isFactory && tag?.type === 'Literal' && tag.value === 'a' && !!props && !hasRef(props);
};

/**
 * Rewrites `factory('a', props, …)` in place so the tag is picked once the props are known.
 *
 * @example
 * _jsx('a', { href })  →  (_anchorProps => _jsx(_anchorProps.href == null ? 'a' : Link, _anchorProps))({ href })
 */
const pickTagAtRuntime = (call: CallExpression, link: Expression) => {
  const [, props, ...rest] = call.arguments;
  const hasNoHref: Expression = {
    type: 'BinaryExpression',
    operator: '==',
    left: {
      type: 'MemberExpression',
      object: identifier(PROPS),
      property: identifier('href'),
      computed: false,
      optional: false,
    },
    right: { type: 'Literal', value: null },
  };
  const tag: Expression = {
    type: 'ConditionalExpression',
    test: hasNoHref,
    consequent: { type: 'Literal', value: 'a' },
    alternate: link,
  };
  const inner: CallExpression = { ...call, arguments: [tag, identifier(PROPS), ...rest] };

  call.callee = {
    type: 'ArrowFunctionExpression',
    params: [identifier(PROPS) as Pattern],
    body: inner,
    expression: true,
  };
  call.arguments = [props];
};

const walk = (node: EstreeNode, visitor: (node: EstreeNode) => void) => {
  visitor(node);
  Object.entries(node).forEach(([key, value]) => {
    if (key === 'loc' || key === 'range' || key === 'position') return;
    (Array.isArray(value) ? value : [value]).forEach(child => {
      if (isEstreeNode(child)) walk(child, visitor);
    });
  });
};

/** Renders literal `<a>` tags that have an `href` through the host's link component, the way markdown links already are. */
export const overrideAnchors = (program: Program, lookup: () => Expression): Program => {
  walk(program, node => {
    if (isAnchorCall(node)) pickTagAtRuntime(node, lookup());
  });
  return program;
};

const declaresProvider = (program: Program) => {
  let found = false;
  walk(program, node => {
    if (node.type === 'Identifier' && node.name === MDX_PROVIDER) found = true;
  });
  return found;
};

/** `overrideAnchors` for the `mdx` compile pipeline, which looks `a` up from the components provider. */
export const recmaOverridableAnchors: Plugin<[], Program> = () => tree => {
  if (!declaresProvider(tree)) return;

  // A provider without `a` (the TOC's) must still render a plain anchor.
  overrideAnchors(tree, () => ({
    type: 'LogicalExpression',
    operator: '??',
    left: anchorFrom({ type: 'CallExpression', callee: identifier(MDX_PROVIDER), arguments: [], optional: false }),
    right: { type: 'Literal', value: 'a' },
  }));
};

/** `overrideAnchors` for mdxish exports, which are evaluated with the host link bound to `MDXISH_ANCHOR`. */
export const overrideMdxishAnchors = (program: Program): Program =>
  overrideAnchors(program, () => identifier(MDXISH_ANCHOR));
