import { describe, expect, it } from "vitest";
import { expenseSchema } from "@/lib/validation";

describe("expenseSchema", () => {
  it("accepts valid expense", () => {
    const result = expenseSchema.safeParse({
      date: "2026-03-15",
      amount: "18.75",
      category: "Food",
      description: "Coffee"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid amount", () => {
    const result = expenseSchema.safeParse({
      date: "2026-03-15",
      amount: "0",
      category: "Food",
      description: "Coffee"
    });

    expect(result.success).toBe(false);
  });

  it("rejects short description", () => {
    const result = expenseSchema.safeParse({
      date: "2026-03-15",
      amount: "10",
      category: "Food",
      description: "A"
    });

    expect(result.success).toBe(false);
  });
});
