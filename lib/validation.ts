import { z } from "zod";
import { EXPENSE_CATEGORIES } from "@/lib/types";

export const expenseSchema = z.object({
  date: z.string().min(1, "Date is required"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((value) => Number.isFinite(Number(value)) && Number(value) > 0, {
      message: "Amount must be a positive number"
    }),
  category: z.enum(EXPENSE_CATEGORIES, {
    errorMap: () => ({ message: "Please select a valid category" })
  }),
  description: z
    .string()
    .min(2, "Description must be at least 2 characters")
    .max(120, "Description must be under 120 characters")
});

export type ExpenseFormErrors = Partial<Record<keyof z.infer<typeof expenseSchema>, string>>;
