import { APIError, handleError } from "../utils/errorHandler.js";
const BASE_URL = "https://dummyjson.com/products";
export async function fetchProducts(limit = 5) {
    try {
        const response = await fetch(`${BASE_URL}?limit=${limit}`);
        if (!response.ok) {
            throw new APIError(`Failed to fetch products: ${response.statusText}`);
        }
        const data = (await response.json());
        return data.products;
    }
    catch (error) {
        handleError(error);
        return [];
    }
}
export async function fetchProductsByCategory(category) {
    try {
        const response = await fetch(`${BASE_URL}/category/${encodeURIComponent(category)}`);
        if (!response.ok) {
            throw new APIError(`Failed to fetch category "${category}": ${response.statusText}`);
        }
        const data = (await response.json());
        return data.products;
    }
    catch (error) {
        handleError(error);
        return [];
    }
}
//# sourceMappingURL=apiService.js.map