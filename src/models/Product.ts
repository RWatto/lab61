// this is the basic product stuff
export class Product {
  public sku: string;
  public name: string;
  public price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }

  // returns the details as a little formatted string
  public displayDetails(): string {
    return `SKU: ${this.sku}, Name: ${this.name}, Price: $${this.price.toFixed(2)}`;
  }

  // default price, no extra tax
  public getPriceWithTax(): number {
    return this.price;
  }
}