// this is the basic product stuff
export class Product {
    sku;
    name;
    price;
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    // returns the details as a little formatted string
    displayDetails() {
        return `SKU: ${this.sku}, Name: ${this.name}, Price: $${this.price.toFixed(2)}`;
    }
    // default price, no extra tax
    getPriceWithTax() {
        return this.price;
    }
}
//# sourceMappingURL=Product.js.map