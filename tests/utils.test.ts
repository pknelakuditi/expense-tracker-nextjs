import { describe, expect, it, vi } from "vitest";
import { downloadCsv, formatCurrency, getMonthKey } from "@/lib/utils";

describe("utils", () => {
  it("formats currency with USD", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
  });

  it("creates month key", () => {
    expect(getMonthKey("2026-03-15")).toBe("2026-03");
  });

  it("downloads a csv file", () => {
    const appendSpy = vi.spyOn(document.body, "appendChild");
    const removeSpy = vi.spyOn(document.body, "removeChild");
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);

    const createObjectURL = vi.fn(() => "blob:mock");
    const revokeObjectURL = vi.fn();

    Object.defineProperty(URL, "createObjectURL", {
      value: createObjectURL,
      configurable: true
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      value: revokeObjectURL,
      configurable: true
    });

    downloadCsv([
      {
        id: "1",
        date: "2026-03-01",
        amount: 20,
        category: "Food",
        description: "Lunch",
        createdAt: "2026-03-01",
        updatedAt: "2026-03-01"
      }
    ]);

    expect(appendSpy).toHaveBeenCalled();
    expect(clickSpy).toHaveBeenCalled();
    expect(removeSpy).toHaveBeenCalled();
    expect(createObjectURL).toHaveBeenCalled();
    expect(revokeObjectURL).toHaveBeenCalled();
  });
});
