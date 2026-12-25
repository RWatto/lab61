import { Product } from "./Product.js";

export class DigitalProduct extends Product {
  public fileSize: number;

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }

  // digital items don't get tax
  public override getPriceWithTax(): number {
    return this.price;
  }

  // megabytes, with a simple label
  public get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  public get fileSizeInMB(): string {
    return this.formattedFileSize;
  }
}