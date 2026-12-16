import test from "node:test";
import assert from "node:assert/strict";
import { Question } from "../src/domain/question.js";
test("domain invariants", () => {
  const question = new Question("Alex", "What is a module?", "Give an example");
  const answer = question.reply("Pat", "A file that exports a function");
  assert.throws(() => question.accept("Pat", answer.id));
  question.accept("Alex", answer.id);
  assert.equal(question.accepted, answer.id);
});
