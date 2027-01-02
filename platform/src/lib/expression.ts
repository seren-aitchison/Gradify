/** A small parser for f(x, y), so typed functions run without eval (the site's Content-Security-Policy forbids it). */
export type Fn = (x: number, y: number, t: number) => number;

const FUNCTIONS: Record<string, (v: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10 };
const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E };

export function compile(source: string): Fn {
  const tokens = source.toLowerCase().replace(/\s+/g, "").match(/\d+(\.\d+)?|\.\d+|[a-z]+|./g) ?? [];
  let i = 0;
  const peek = () => tokens[i];
  const expect = (t: string) => { if (tokens[i++] !== t) throw new Error(`Expected “${t}”`); };

  const sum = (): Fn => {
    let left = product();
    while (peek() === "+" || peek() === "-") {
      const op = tokens[i++], l = left, r = product();
      left = op === "+" ? (x, y, t) => l(x, y, t) + r(x, y, t) : (x, y, t) => l(x, y, t) - r(x, y, t);
    }
    return left;
  };
  const product = (): Fn => {
    let left = signed();
    for (;;) {
      const next = peek();
      // 2x, 3sin(x) and x(y+1) multiply without a sign
      const implied = next !== undefined && /^(\d|\.|[a-z]|\()/.test(next);
      if (next !== "*" && next !== "/" && !implied) return left;
      if (!implied) i++;
      const l = left, r = signed();
      left = next === "/" ? (x, y, t) => l(x, y, t) / r(x, y, t) : (x, y, t) => l(x, y, t) * r(x, y, t);
    }
  };
  // a leading minus binds looser than a power: -x^2 is -(x^2)
  const signed = (): Fn => {
    if (peek() === "-") { i++; const v = signed(); return (x, y, t) => -v(x, y, t); }
    return power();
  };
  const power = (): Fn => {
    const base = atom();
    if (peek() !== "^") return base;
    i++;
    const exponent = signed();
    return (x, y, t) => Math.pow(base(x, y, t), exponent(x, y, t));
  };
  const atom = (): Fn => {
    const token = tokens[i++];
    if (token === undefined) throw new Error("The function ends too soon");
    if (/^[\d.]/.test(token)) { const v = Number(token); if (Number.isNaN(v)) throw new Error(`“${token}” isn't a number`); return () => v; }
    if (token === "(") { const v = sum(); expect(")"); return v; }
    if (token === "x") return (x) => x;
    if (token === "y") return (_, y) => y;
    if (token === "t") return (_, __, t) => t;
    if (Object.hasOwn(CONSTANTS, token)) { const v = CONSTANTS[token]!; return () => v; }
    if (Object.hasOwn(FUNCTIONS, token)) { const f = FUNCTIONS[token]!; expect("("); const v = sum(); expect(")"); return (x, y, t) => f(v(x, y, t)); }
    throw new Error(`“${token}” isn't something this can plot`);
  };

  const result = sum();
  if (i < tokens.length) throw new Error(`Unexpected “${tokens[i]}”`);
  return result;
}
