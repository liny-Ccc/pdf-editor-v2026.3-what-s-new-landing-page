import { test } from "node:test";
import { strict as assert } from "node:assert";
import { faqs } from "./content";

test("FAQ states most Proofs of Concept are free, with loyalty consideration and scope confirmed up front", () => {
  const answer = faqs.find(([question]) => question === "Is a Foxit IDP Proof of Concept free?")?.[1];
  assert.ok(answer, "expected an FAQ asking whether a Proof of Concept is free");
  assert.ok(
    answer.startsWith("Most Foxit IDP Proofs of Concept are provided at no cost."),
    "expected the answer to open by stating most Proofs of Concept are free",
  );
  assert.ok(
    answer.includes("Existing Foxit customers also receive loyalty consideration."),
    "expected the answer to state loyalty consideration for existing customers",
  );
  assert.ok(
    answer.includes("before work begins") && answer.includes("fees for larger evaluations"),
    "expected the answer to say scope and any fees are confirmed before work begins",
  );
  assert.ok(
    !answer.includes("determined individually") && !answer.includes("qualification conversation"),
    "expected the older hedged pricing wording to be gone",
  );
});


test("FAQ confirms Foxit IDP is available to purchase and recommends a demo and POC", () => {
  const answer = faqs.find(([question]) => question === "Is Foxit IDP available to purchase?")?.[1];
  assert.ok(answer, "expected an FAQ asking whether Foxit IDP is available to purchase");
  assert.ok(answer.startsWith("Yes"), "expected the answer to open by confirming availability");
  assert.ok(
    answer.includes("demo") && answer.includes("Proof of Concept"),
    "expected the answer to recommend starting with a demo and a Proof of Concept",
  );
  assert.ok(
    !answer.includes("2027") && !answer.includes("planned for broader commercial availability"),
    "expected no remaining claim that availability is a future target",
  );
});
