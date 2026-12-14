import { ValidationError } from "./errorHandler.js";

export function calculateTax(price: number, category: string): number {
  if (price < 0) {
    throw new ValidationError("Price must be non-negative.");
  }

  const taxRate = category.toLowerCase() === "groceries" ? 0.03 : 0.0475;
  const taxAmount = price * taxRate;
  return Number(taxAmount.toFixed(2));
}