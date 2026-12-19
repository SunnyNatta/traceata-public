import { describe, expect, it } from 'vitest';
import { kid, kids, parseXml, textOf } from '../../src/scripts/formats/xmltree';

describe('parseXml', () => {
  it('builds a tree of local names with attributes and decoded text', () => {
    const root = parseXml(
      '<?xml version="1.0"?><a:r xmlns:a="x" k="1 &amp; 2"><a:c>one &lt; two</a:c><c/><c><![CDATA[<raw>]]></c></a:r>',
    );
    expect(root?.name).toBe('r');
    expect(root?.attrs.k).toBe('1 & 2');
    expect(root?.children.map((c) => c.name)).toEqual(['c', 'c', 'c']);
    expect(root?.children[0].text).toBe('one < two');
    expect(root?.children[2].text).toBe('<raw>');
  });
  it('ignores comments and a DOCTYPE', () => {
    expect(parseXml('<!DOCTYPE r><!-- x --><r><!-- y -->t</r>')?.text).toBe('t');
  });
  it.each([['<a><b></a>'], ['<a>'], ['</a>'], [''], ['plain'], ['<a/><b/>']])('gives null for %j', (text) => {
    expect(parseXml(text)).toBeNull();
  });
  it('finds children by name', () => {
    const root = parseXml('<r><a>1</a><b> 2 </b><a>3</a><e> </e></r>');
    if (!root) throw new Error('parse');
    expect(kids(root, 'a').map((n) => n.text)).toEqual(['1', '3']);
    expect(kid(root, 'b')?.text).toBe(' 2 ');
    expect(kid(root, 'z')).toBeNull();
    expect(textOf(root, 'b')).toBe('2');
    expect(textOf(root, 'e')).toBeNull();
    expect(textOf(root, 'z')).toBeNull();
  });
  it('handles a deep document without a stack overflow', () => {
    const depth = 20000;
    const root = parseXml(`${'<a>'.repeat(depth)}${'</a>'.repeat(depth)}`);
    expect(root?.name).toBe('a');
  });
});
