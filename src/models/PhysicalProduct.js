import { Product } from "./Product.js";
export class PhysicalProduct extends Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    // physical things get 10% tax
    getPriceWithTax() {
        return this.price * 1.10;
    }
    // this one makes the weight look nice
    get formattedWeight() {
        return `${this.weight} kg`;
    }
    get weightInKg() {
        return this.formattedWeight;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map