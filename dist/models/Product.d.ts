export interface ProductData {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating?: number | undefined;
    stock?: number | undefined;
    brand?: string | undefined;
}
export declare class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating?: number | undefined;
    stock?: number | undefined;
    brand?: string | undefined;
    constructor(data: ProductData);
    getPriceWithDiscount(): number;
    displayDetails(): void;
}
//# sourceMappingURL=Product.d.ts.map