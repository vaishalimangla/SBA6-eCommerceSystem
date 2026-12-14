import { ProductData } from "../models/Product.js";
import { APIError, handleError } from "../utils/errorHandler.js";

interface DummyJsonResponse {
  products: ProductData[];
  total: number;
  skip: number;
  limit: number;
}

const BASE_URL = "https://dummyjson.com";

export async function fetchProducts(limit: number = 5): Promise<ProductData[]> {
  try {
    const response = await fetch(`${BASE_URL}?limit=${limit}`);

    if (!response.ok) {
      throw new APIError(`Failed to fetch products: ${response.statusText}`, response.status);
    }

    const data = (await response.json()) as DummyJsonResponse;
    return data.products;
  } catch (error) {
    handleError(error);
    return [];
  }
}

export async function fetchProductsByCategory(category: string): Promise<ProductData[]> {
  try {
    const response = await fetch(`${BASE_URL}/category/${encodeURIComponent(category)}`);

    if (!response.ok) {
      throw new APIError(`Failed to fetch category "${category}": ${response.statusText}`, response.status);
    }

    const data = (await response.json()) as DummyJsonResponse;
    return data.products;
  } catch (error) {
    handleError(error);
    return [];
  }
}