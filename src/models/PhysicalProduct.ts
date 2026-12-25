import { Product } from "./Product.js";

export class PhysicalProduct extends Product {
  public weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }

  // physical things get 10% tax
  public override getPriceWithTax(): number {
    return this.price * 1.10;
  }

  // this one makes the weight look nice
  public get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  public get weightInKg(): string {
    return this.formattedWeight;
  }
}