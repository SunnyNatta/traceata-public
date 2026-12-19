// A small XML tree for the readers (KML, TCX): element names are local (`gx:Track` is `Track`), text is decoded, and
// nothing is fetched or expanded. The same tokenizer as the GPX reader, so it runs in the worker. Not a validator.
import { attributes, decode, local, TOKEN } from '../gpx/xml';

export type XmlNode = {
  /** The local name, without prefix. */
  name: string;
  attrs: Record<string, string>;
  children: XmlNode[];
  /** The element's own text, decoded, in order. */
  text: string;
};

/** The root element, or null when the tags do not nest properly or nothing is there. */
export function parseXml(source: string): XmlNode | null {
  const token = new RegExp(TOKEN.source, 'g');
  const stack: XmlNode[] = [];
  let root: XmlNode | null = null;
  let last = 0;
  for (let m = token.exec(source); m; m = token.exec(source)) {
    const between = m.index > last ? source.slice(last, m.index) : '';
    last = token.lastIndex;
    const top = stack[stack.length - 1];
    if (top && between) top.text += decode(between);
    if (m[1] !== undefined) {
      if (top) top.text += m[1];
      continue;
    }
    if (m[3] === undefined) continue;
    const name = local(m[3]);
    if (m[2] === '/') {
      if (!top || top.name !== name) return null;
      stack.pop();
      continue;
    }
    const node: XmlNode = { name, attrs: attributes(m[4]), children: [], text: '' };
    if (top) top.children.push(node);
    else if (root === null) root = node;
    else return null;
    if (m[5] !== '/') stack.push(node);
  }
  return stack.length === 0 ? root : null;
}

/** The direct children with this name. */
export const kids = (node: XmlNode, name: string): XmlNode[] => node.children.filter((c) => c.name === name);

/** The first direct child with this name. */
export const kid = (node: XmlNode, name: string): XmlNode | null => node.children.find((c) => c.name === name) ?? null;

/** The trimmed text of the first direct child with this name; null when absent or blank. */
export function textOf(node: XmlNode, name: string): string | null {
  const text = kid(node, name)?.text.trim();
  return text ? text : null;
}
