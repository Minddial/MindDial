import test from "node:test";
import assert from "node:assert/strict";
import { createState, updateState, restoreState } from "../state/model.mjs";
const morning = new Date(2026, 10, 20, 9).getTime();
test("same-day edits do not grant another ticket", () => {
  const first = updateState(createState(), {
    type: "record",
    mood: "joy",
    text: "행복한 하루",
    now: morning,
  });
  const edited = updateState(first, {
    type: "record",
    mood: "anger",
    text: "나중에 마음이 바뀌었다",
    now: morning + 1000,
  });
  assert.equal(edited.entries.length, 1);
  assert.equal(edited.tickets, 6);
  assert.equal(edited.entries[0].id, first.entries[0].id);
  const tomorrow = updateState(edited, {
    type: "record",
    mood: "calm",
    text: "다음 날",
    now: morning + 86400000,
  });
  assert.equal(tomorrow.entries.length, 2);
  assert.equal(tomorrow.tickets, 7);
});
test("invalid journals do not create rewards", () => {
  for (const text of ["   ", "가".repeat(201)])
    assert.throws(() =>
      updateState(createState(), { type: "record", mood: "joy", text }),
    );
  assert.throws(() =>
    updateState(createState(), {
      type: "record",
      mood: "unknown",
      text: "테스트",
    }),
  );
});
test("capsules preserve the original journal when it is later edited", () => {
  const record = updateState(createState(), {
    type: "record",
    mood: "joy",
    text: "기억할 순간",
    now: morning,
  });
  const capsule = updateState(record, {
    type: "capsule",
    entryId: record.entries[0].id,
    message: "다시 떠올려봐",
    now: morning + 1,
  });
  assert.throws(() =>
    updateState(capsule, {
      type: "capsule",
      entryId: record.entries[0].id,
      message: "중복",
    }),
  );
  const changed = updateState(capsule, {
    type: "record",
    mood: "calm",
    text: "수정한 기록",
    now: morning + 2,
  });
  assert.equal(changed.capsules[0].text, "기억할 순간");
  const opened = updateState(changed, {
    type: "openCapsule",
    capsuleId: capsule.capsules[0].id,
    now: morning + 3,
  });
  assert.equal(opened.capsules[0].openedAt, morning + 3);
  assert.equal(
    restoreState(JSON.parse(JSON.stringify(opened))).capsules[0].message,
    "다시 떠올려봐",
  );
});
test("mission rewards are idempotent", () => {
  const negative = updateState(createState(), {
    type: "record",
    mood: "anxiety",
    text: "걱정이 많았어",
    now: morning,
  });
  const first = updateState(negative, {
    type: "mission",
    entryId: negative.entries[0].id,
  });
  const second = updateState(first, {
    type: "mission",
    entryId: negative.entries[0].id,
  });
  assert.equal(first.tickets, 7);
  assert.equal(second.tickets, 7);
  assert.throws(() =>
    updateState(first, { type: "mission", entryId: "missing" }),
  );
});
test("draws spend the exact amount and reject insufficient tickets", () => {
  const canvas = updateState(createState(), {
    type: "draw",
    kind: "canvas",
    index: 2,
    id: "c",
  });
  assert.equal(canvas.tickets, 2);
  assert.equal(canvas.fortunes.length, 1);
  assert.throws(() => updateState(canvas, { type: "draw", kind: "canvas" }));
  let s = updateState(canvas, {
    type: "draw",
    kind: "sticker",
    index: 1,
    id: "s1",
  });
  s = updateState(s, { type: "draw", kind: "sticker", index: 1, id: "s2" });
  assert.equal(s.tickets, 0);
  assert.deepEqual(s.stickers, [1]);
  assert.throws(() => updateState(s, { type: "draw", kind: "sticker" }));
});
test("damaged persistence is rejected", () => {
  assert.throws(() => restoreState({ version: 1, tickets: -1 }));
  assert.throws(() => restoreState({ ...createState(), capsules: null }));
});

test('all six sticker slots can be awarded without changing the canvas pool', () => {
 const sticker=updateState(createState(),{type:'draw',kind:'sticker',index:5});
 assert.deepEqual(sticker.stickers,[5]);
 const canvas=updateState(createState(),{type:'draw',kind:'canvas',index:5});
 assert.equal(canvas.fortunes[0].index,2);
});
