import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { pocSchema } from "./form-schema";

const valid = {
  fullName: "Taylor Example",
  email: "taylor@example.com",
  jobTitle: "",
  company: "Example Company",
  country: "",
  phone: "",
  challenge: "",
};

describe("Demo request rules", () => {
  test("a request with only required fields is valid", () => {
    assert.equal(pocSchema.safeParse(valid).success, true);
  });

  for (const field of ["fullName", "email", "company"] as const) {
    test(`${field} is required`, () => {
      assert.equal(pocSchema.safeParse({ ...valid, [field]: "" }).success, false);
    });
  }

  test("job title, country, phone and challenge are optional", () => {
    for (const field of ["jobTitle", "country", "phone", "challenge"] as const) {
      assert.equal(pocSchema.safeParse({ ...valid, [field]: "" }).success, true);
    }
  });

  test("phone accepts international formats and rejects letters", () => {
    assert.equal(pocSchema.safeParse({ ...valid, phone: "+1 (555) 010-2233" }).success, true);
    assert.equal(pocSchema.safeParse({ ...valid, phone: "call me later" }).success, false);
  });

  test("invalid email fails validation", () => {
    assert.equal(pocSchema.safeParse({ ...valid, email: "not-an-email" }).success, false);
  });

  test("overlong free text is rejected", () => {
    assert.equal(pocSchema.safeParse({ ...valid, challenge: "x".repeat(2001) }).success, false);
  });
});
