import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudExportHub } from "@/components/CloudExportHub";
import { Expense } from "@/lib/types";

const expenses: Expense[] = [
  {
    id: "1",
    date: "2026-03-02",
    amount: 25,
    category: "Food",
    description: "Breakfast",
    createdAt: "2026-03-02T10:00:00.000Z",
    updatedAt: "2026-03-02T10:00:00.000Z"
  },
  {
    id: "2",
    date: "2026-03-08",
    amount: 80,
    category: "Bills",
    description: "Electric bill",
    createdAt: "2026-03-08T10:00:00.000Z",
    updatedAt: "2026-03-08T10:00:00.000Z"
  }
];

describe("CloudExportHub", () => {
  beforeEach(() => {
    localStorage.clear();
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: vi.fn().mockResolvedValue(undefined)
      },
      configurable: true
    });
  });

  it("generates a share link and copies it to the clipboard", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText");

    render(
      <CloudExportHub
        expenses={expenses}
        isOpen
        onClose={vi.fn()}
        shareLinkFactory={() => "https://exports.agilefin.app/share/tax-report/mock1234"}
      />
    );

    await user.click(screen.getByRole("button", { name: /share link/i }));
    await user.click(screen.getByRole("button", { name: /generate link/i }));

    expect(await screen.findByText(/secure link generated for sharing/i)).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith("https://exports.agilefin.app/share/tax-report/mock1234");
  });

  it("launches a cloud export and writes it into history", async () => {
    const user = userEvent.setup();
    let resolveExport:
      | ((value: {
          id: string;
          createdAt: string;
          destination: "email";
          templateId: "tax-report";
          recordCount: number;
          targetLabel: string;
          status: "completed";
        }) => void)
      | undefined;
    const processor = vi.fn(
      () =>
        new Promise<{
          id: string;
          createdAt: string;
          destination: "email";
          templateId: "tax-report";
          recordCount: number;
          targetLabel: string;
          status: "completed";
        }>((resolve) => {
          resolveExport = resolve;
        })
    );

    render(
      <CloudExportHub
        expenses={expenses}
        isOpen
        onClose={vi.fn()}
        processor={processor}
      />
    );

    await user.click(screen.getByRole("button", { name: /launch export/i }));

    expect(screen.getByRole("button", { name: /processing in cloud/i })).toBeDisabled();
    resolveExport?.({
      id: "history-1",
      createdAt: "2026-03-15T12:00:00.000Z",
      destination: "email",
      templateId: "tax-report",
      recordCount: 2,
      targetLabel: "finance-team@example.com",
      status: "completed"
    });
    await waitFor(() => expect(processor).toHaveBeenCalledTimes(1));
    expect(await screen.findByText(/finance-team@example.com • 2 records/i)).toBeInTheDocument();
  });

  it("updates the schedule summary when automation is enabled", async () => {
    const user = userEvent.setup();

    render(
      <CloudExportHub
        expenses={expenses}
        isOpen
        onClose={vi.fn()}
      />
    );

    await user.click(screen.getByRole("checkbox"));

    expect(
      await screen.findByText(/next weekly backup routes tax report to email delivery/i)
    ).toBeInTheDocument();
  });
});
