import { Product } from "./models/Product.js";
import { fetchProducts, fetchProductsByCategory } from "./services/apiService.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { handleError } from "./utils/errorHandler.js";
async function runApp() {
    try {
        console.log("Fetching standard products...\n");
        const rawProducts = await fetchProducts(3);
        // Fetch groceries specifically to demonstrate the 3% tax rate rule
        console.log("Fetching grocery products...\n");
        const rawGroceries = await fetchProductsByCategory("groceries");
        const allData = [...rawProducts, ...rawGroceries.slice(0, 2)];
        const products = allData.map((item) => new Product(item));
        for (const product of products) {
            product.displayDetails();
            const discountedPrice = product.getPriceWithDiscount();
            const taxAmount = calculateTax(discountedPrice, product.category);
            const finalTotal = Number((discountedPrice + taxAmount).toFixed(2));
            console.log(`Estimated Tax: +$${taxAmount.toFixed(2)}`);
            console.log(`Final Total (After Discount & Tax): $${finalTotal.toFixed(2)}`);
            console.log(`====================================\n`);
        }
        // Demonstrate error handling with a non-existent category
        console.log("Testing error handling with invalid endpoint...");
        await fetchProductsByCategory("non-existent-category-xyz");
    }
    catch (error) {
        handleError(error);
    }
}
runApp();
//# sourceMappingURL=main.js.map