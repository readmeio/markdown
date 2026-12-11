import type { CustomComponents } from '../../../types';

import { RUNTIME_COMPONENT_TAGS, STANDARD_HTML_TAGS } from '../../../utils/common-html-words';

/** Convert a string to PascalCase */
export function toPascalCase(str: string): string {
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

/**
 * Find a component in the components hash using case-insensitive matching.
 * Returns the actual key from the map, or null if not found.
 *
 * Matching priority:
 * 1. Exact match
 * 2. PascalCase version
 * 3. Case-insensitive match
 */
export function getComponentName(componentName: string, components: CustomComponents): string | null {
  // 1. Try exact match
  if (componentName in components) return componentName;

  // 2. Try PascalCase version
  const pascalCase = toPascalCase(componentName);
  if (pascalCase in components) return pascalCase;

  // 3. Try case-insensitive match
  const lowerName = componentName.toLowerCase();
  const lowerPascal = pascalCase.toLowerCase();

  return (
    Object.keys(components).find(key => {
      const lowerKey = key.toLowerCase();
      return lowerKey === lowerName || lowerKey === lowerPascal;
    }) ?? null
  );
}

/** Whether a tag is neither a runtime/standard HTML tag nor a known component, so mdxish can't render it. */
export function isUnknownComponentName(tagName: string, components: CustomComponents): boolean {
  return (
    !RUNTIME_COMPONENT_TAGS.has(tagName) &&
    !STANDARD_HTML_TAGS.has(tagName.toLowerCase()) &&
    !getComponentName(tagName, components)
  );
}
