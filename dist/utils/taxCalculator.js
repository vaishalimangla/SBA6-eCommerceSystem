import { ValidationError } from "./errorHandler.js";
export function calculateTax(price, category) {
    if (price < 0) {
        throw new ValidationError("Price must be non-negative.");
    }
    const taxRate = category.toLowerCase() === "groceries" ? 0.03 : 0.0475;
    const taxAmount = price * taxRate;
    return Number(taxAmount.toFixed(2));
}
//# sourceMappingURL=taxCalculator.js.map