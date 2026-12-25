import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
const products = [
    new PhysicalProduct("LAP-001", "Laptop", 1200, 2.5),
    new DigitalProduct("BOOK-001", "TypeScript Book", 25, 150)
];
// each product handles its own tax when we loop it
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price: $${calculateTax(product).toFixed(2)}`);
    if (product instanceof PhysicalProduct) {
        console.log(`Weight: ${product.formattedWeight}`);
    }
    else if (product instanceof DigitalProduct) {
        console.log(`File Size: ${product.formattedFileSize}`);
    }
    console.log("");
}
//# sourceMappingURL=main.js.map