import type { CallExpression, Expression, Node as EstreeNode, Program } from 'estree';
import type { Plugin } from 'unified';

import { isEstreeNode, JSX_FACTORIES } from './strip-tags';

/** The binding MDX's function-body output reads its components provider into. */
const MDX_PROVIDER = '_provideComponents';

/** The binding mdxish evaluates exports with, named so an author's own export can't shadow it. */
export const MDXISH_COMPONENTS = '__mdxishComponents';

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

const hasProp = (props: CallExpression['arguments'][number] | undefined, name: string) =>
  props?.type === 'ObjectExpression' &&
  props.properties.some(
    prop =>
      prop.type === 'Property' &&
      !prop.computed &&
      ((prop.key.type === 'Identifier' && prop.key.name === name) ||
        (prop.key.type === 'Literal' && prop.key.value === name)),
  );

/**
 * Matches a compiled literal `<a href>`: `_jsx('a', …)` from MDX or `React.createElement('a', …)` from mdxish.
 *
 * Anchors without an `href` (jump targets) or with a `ref` (link components don't forward it) are left alone.
 */
const isLinkCall = (node: EstreeNode): node is CallExpression => {
  if (node.type !== 'CallExpression') return false;
  const { callee } = node;
  const isFactory = (callee.type === 'Identifier' && JSX_FACTORIES.has(callee.name)) || isCreateElement(callee);
  const [tag, props] = node.arguments;

  return isFactory && tag?.type === 'Literal' && tag.value === 'a' && hasProp(props, 'href') && !hasProp(props, 'ref');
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

/** Renders literal `<a href>` tags through the component map's `a`, the way markdown links already are. */
export const overrideAnchors = (program: Program, lookup: () => Expression): Program => {
  walk(program, node => {
    if (isLinkCall(node)) node.arguments[0] = lookup();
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

/** `overrideAnchors` for mdxish exports, which are evaluated with the component map bound to `MDXISH_COMPONENTS`. */
export const overrideMdxishAnchors = (program: Program): Program =>
  overrideAnchors(program, () => anchorFrom(identifier(MDXISH_COMPONENTS)));
