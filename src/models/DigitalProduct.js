import { Product } from "./Product.js";
export class DigitalProduct extends Product {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    // digital items don't get tax
    getPriceWithTax() {
        return this.price;
    }
    // megabytes, with a simple label
    get formattedFileSize() {
        return `${this.fileSize} MB`;
    }
    get fileSizeInMB() {
        return this.formattedFileSize;
    }
}
//# sourceMappingURL=DigitalProduct.js.map