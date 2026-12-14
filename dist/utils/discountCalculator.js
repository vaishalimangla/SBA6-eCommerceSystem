import { ValidationError } from "./errorHandler.js";
export function calculateDiscount(price, discountPercentage) {
    if (price < 0 || discountPercentage < 0) {
        throw new ValidationError("Price and discount percentage must be non-negative.");
    }
    const discountAmount = price * (discountPercentage / 100);
    return Number(discountAmount.toFixed(2));
}
//# sourceMappingURL=discountCalculator.js.map