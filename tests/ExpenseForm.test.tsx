import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExpenseForm } from "@/components/ExpenseForm";

describe("ExpenseForm", () => {
  it("submits valid form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<ExpenseForm onSubmit={onSubmit} editingExpense={null} onCancelEdit={vi.fn()} />);

    await user.clear(screen.getByLabelText(/amount/i));
    await user.type(screen.getByLabelText(/amount/i), "55.5");
    await user.type(screen.getByLabelText(/description/i), "Groceries");
    await user.click(screen.getByRole("button", { name: /add expense/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("shows validation errors on invalid submit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<ExpenseForm onSubmit={onSubmit} editingExpense={null} onCancelEdit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /add expense/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText(/amount is required/i)).toBeInTheDocument();
  });
});
