import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TopBar } from "@/components/TopBar";

describe("TopBar", () => {
  it("opens the cloud export hub", async () => {
    const user = userEvent.setup();
    const onOpenCloudExport = vi.fn();

    render(
      <TopBar
        allExpensesCount={4}
        onSeedSampleExpenses={vi.fn()}
        onClearExpenses={vi.fn()}
        onOpenCloudExport={onOpenCloudExport}
      />
    );

    await user.click(screen.getByRole("button", { name: /open cloud hub/i }));

    expect(onOpenCloudExport).toHaveBeenCalledTimes(1);
  });

  it("disables cloud export when there are no expenses", () => {
    render(
      <TopBar
        allExpensesCount={0}
        onSeedSampleExpenses={vi.fn()}
        onClearExpenses={vi.fn()}
        onOpenCloudExport={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: /open cloud hub/i })).toBeDisabled();
  });
});
