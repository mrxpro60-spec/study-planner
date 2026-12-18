const test = require("node:test");
const assert = require("node:assert/strict");
const planner = require("./planner");
const [a,b] = require("./cases.json");
function store() {
  const data = new Map();
  return {getItem: k => data.get(k), setItem: (k,v) => data.set(k,v)};
}
test("Т1. Отказ при пустом названии", () => {
  const p = planner(store());
  assert.throws(() => p.add("   ",a[1],a[2]), /Заполните/);
  assert.equal(p.list().length,0);
});
test("Т2. Ближайшая дата первая, равные даты упорядочены по ID", () => {
  const p = planner(store());
  p.add(...a); p.add(...b); p.add(...b);
  assert.deepEqual(p.list().map(t => t.id),[2,3,1]);
});
test("Т3. После повторного чтения отмечена только выбранная запись", () => {
  const s = store(), p = planner(s);
  p.add(...a); p.add(...a); p.toggle(2);
  assert.deepEqual(planner(s).list().map(t => t.done),[false,true]);
});
