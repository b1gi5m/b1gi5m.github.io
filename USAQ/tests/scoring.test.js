// 실행: node tests/scoring.test.js
const assert = require("assert");
const ITEMS = require("../js/items.js");
const USAQ = require("../js/scoring.js");

assert.strictEqual(ITEMS.length, 20, "문항은 20개여야 합니다");

const rev = ITEMS.map((it, i) => (it.reverse ? i + 1 : null)).filter(Boolean);
assert.deepStrictEqual(rev, [1, 4, 6, 7, 9, 10, 12, 13, 14, 15, 19], "역채점 문항 번호");

// 가장 무조건적인 응답: 정채점 7, 역채점 1
const high = ITEMS.map((it) => (it.reverse ? 1 : 7));
let r = USAQ.score(high, ITEMS);
assert.strictEqual(r.total, 140);
assert.strictEqual(r.mean, 7);

// 가장 조건적인 응답
const low = ITEMS.map((it) => (it.reverse ? 7 : 1));
r = USAQ.score(low, ITEMS);
assert.strictEqual(r.total, 20);
assert.strictEqual(r.mean, 1);

// 전부 4 → 중간값
r = USAQ.score(new Array(20).fill(4), ITEMS);
assert.strictEqual(r.total, 80);
assert.strictEqual(r.mean, 4);

// 전부 7 → 정채점 9개 7점, 역채점 11개 1점
r = USAQ.score(new Array(20).fill(7), ITEMS);
assert.strictEqual(r.total, 9 * 7 + 11 * 1);

// 잘못된 입력
assert.throws(() => USAQ.score(new Array(19).fill(4), ITEMS));
assert.throws(() => USAQ.score(new Array(20).fill(null), ITEMS));
assert.throws(() => USAQ.score(new Array(20).fill(8), ITEMS));

console.log("ok");
