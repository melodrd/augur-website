// A script to inline in the page, without its comment lines and indentation; the line breaks stay, so it parses as
// written. Only whole-line `//` comments go, so a script inlined this way keeps none inside a template literal.
export const compact = (js: string) => js.replace(/^\s*\/\/.*\n/gm, '').replace(/^[ \t]+/gm, '').trim();
