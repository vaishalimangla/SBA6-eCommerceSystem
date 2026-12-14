import { calculateDiscount } from "../utils/discountCalculator.js";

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

export class Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating?: number | undefined;
  stock?: number | undefined;
  brand?: string | undefined;

  constructor(data: ProductData) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.category = data.category;
    this.price = data.price;
    this.discountPercentage = data.discountPercentage;
    this.rating = data.rating;
    this.stock = data.stock;
    this.brand = data.brand;
  }

  getPriceWithDiscount(): number {
    const discountAmount = calculateDiscount(this.price, this.discountPercentage);
    return Number((this.price - discountAmount).toFixed(2));
  }

  displayDetails(): void {
    console.log(`====================================`);
    console.log(`ID: ${this.id} | ${this.title}`);
    if (this.brand) console.log(`Brand: ${this.brand}`);
    console.log(`Category: ${this.category}`);
    console.log(`Description: ${this.description}`);
    console.log(`Base Price: $${this.price.toFixed(2)}`);
    console.log(`Discount (${this.discountPercentage}%): -$${calculateDiscount(this.price, this.discountPercentage).toFixed(2)}`);
    console.log(`Discounted Price: $${this.getPriceWithDiscount().toFixed(2)}`);
    if (this.stock !== undefined) console.log(`Stock: ${this.stock}`);
    if (this.rating !== undefined) console.log(`Rating: ${this.rating}/5`);
  }
}