// SPDX-License-Identifier: MIT
// Bulk IBAN checksum validator for make.fun program/v1.
// Reads /input/<id>.in (one candidate per line) and writes /output/<id>.out.
// Local use: node main.ts <input-file> <output-file>
// This is plain JavaScript loaded by main.ts: code inside a .ts file goes
// through Node's type-stripping loader and measured noticeably slower.
const { readFileSync, writeFileSync, readdirSync } = process.getBuiltinModule('node:fs');

function resolvePaths() {
  const argv = process.argv;
  if (argv.length >= 4) return [argv[2], argv[3]];
  const names = readdirSync('/input');
  let name = names[0];
  for (const n of names) {
    if (n.endsWith('.in')) { name = n; break; }
  }
  const id = name.endsWith('.in') ? name.slice(0, -3) : name;
  return ['/input/' + name, '/output/' + id + '.out'];
}

// The scan lives in a function so its counters are plain locals, not
// module-scope bindings, which V8 optimizes much better.
function validate(data) {
// Every answer is at most 11 bytes ("CC INVALID\n") and there are at most
// len + 1 lines, so this bound never overflows.
const len = data.length;
const out = Buffer.allocUnsafe(len * 11 + 11);
let o = 0;
let i = 0;

// Single byte-level pass. Spaces are skipped, a-z is upper-cased, and the
// mod-97 remainder of characters 5.. is folded in as they stream by; the first
// four characters are kept in locals and appended at the end of the line.
// The remainder is reduced only when it reaches 2^24, so r * 100 + 35 stays a
// small integer (< 2^31) and most characters cost a multiply-add, not a `%`.
// Bytes >= 0x80 (non-ASCII letters) are neither digits nor A-Z, so they make
// the line invalid; the kit guarantees their upper case never yields A-Z.
while (i < len) {
  let n = 0;
  let ok = 1;
  let r = 0;
  let c0 = 0, c1 = 0, c2 = 0, c3 = 0;
  while (i < len) {
    let c = data[i++];
    if (c === 10) break;
    if (c === 32) continue;
    if (c >= 97 && c <= 122) c -= 32;
    if (n >= 4) {
      if (c >= 48 && c <= 57) {
        r = r * 10 + (c - 48);
      } else if (c >= 65 && c <= 90) {
        r = r * 100 + (c - 55);
      } else {
        ok = 0;
      }
      if (r >= 16777216) r %= 97;
    } else if (n === 0) {
      c0 = c;
    } else if (n === 1) {
      c1 = c;
    } else if (n === 2) {
      c2 = c;
    } else {
      c3 = c;
    }
    n++;
  }
  if (c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90) {
    out[o] = c0;
    out[o + 1] = c1;
    out[o + 2] = 32;
    o += 3;
    let valid = false;
    if (ok === 1 && n >= 15 && n <= 34 &&
        c2 >= 48 && c2 <= 57 && c3 >= 48 && c3 <= 57) {
      // r < 2^24 here, so each step below stays under 2^31.
      r = (r * 100 + (c0 - 55)) % 97;
      r = (r * 100 + (c1 - 55)) % 97;
      r = (r * 100 + (c2 - 48) * 10 + (c3 - 48)) % 97;
      valid = r === 1;
    }
    if (valid) {
      out[o] = 86; out[o + 1] = 65; out[o + 2] = 76; out[o + 3] = 73;
      out[o + 4] = 68; out[o + 5] = 10;
      o += 6;
    } else {
      out[o] = 73; out[o + 1] = 78; out[o + 2] = 86; out[o + 3] = 65;
      out[o + 4] = 76; out[o + 5] = 73; out[o + 6] = 68; out[o + 7] = 10;
      o += 8;
    }
  } else {
    // "XX INVALID\n"
    out[o] = 88; out[o + 1] = 88; out[o + 2] = 32; out[o + 3] = 73;
    out[o + 4] = 78; out[o + 5] = 86; out[o + 6] = 65; out[o + 7] = 76;
    out[o + 8] = 73; out[o + 9] = 68; out[o + 10] = 10;
    o += 11;
  }
}
return out.subarray(0, o);
}

const [inPath, outPath] = resolvePaths();
writeFileSync(outPath, validate(readFileSync(inPath)));
