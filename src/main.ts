import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
import type { Product } from "./models/Product.js";

const form = document.querySelector<HTMLFormElement>("#product-form");
const typeSelect = document.querySelector<HTMLSelectElement>("#product-type");
const measurementLabel = document.querySelector<HTMLLabelElement>("#measurement-label");
const productList = document.querySelector<HTMLUListElement>("#product-list");
const emptyMessage = document.querySelector<HTMLParagraphElement>("#empty-message");

if (!form || !typeSelect || !measurementLabel || !productList || !emptyMessage) {
  throw new Error("The product page is missing a required element.");
}

const productForm = form;
const productTypeSelect = typeSelect;
const productMeasurementLabel = measurementLabel;
const productListElement = productList;
const emptyMessageElement = emptyMessage;

function getInput(id: string): HTMLInputElement {
  const input = document.getElementById(id);
  if (!(input instanceof HTMLInputElement)) {
    throw new Error(`Could not find the ${id} input.`);
  }
  return input;
}

const skuInput = getInput("sku");
const nameInput = getInput("name");
const priceInput = getInput("price");
const measurementInput = getInput("measurement");

const products: Product[] = [
  new PhysicalProduct("LAP-001", "Laptop", 1200, 2.5),
  new DigitalProduct("BOOK-001", "TypeScript Book", 25, 150)
];

function updateMeasurementLabel(): void {
  const isPhysical = productTypeSelect.value === "physical";
  productMeasurementLabel.textContent = isPhysical ? "Weight (kg)" : "File size (MB)";
  measurementInput.placeholder = isPhysical ? "2.5" : "150";
}

function renderProducts(): void {
  productListElement.replaceChildren();
  emptyMessageElement.hidden = products.length > 0;

  products.forEach((product, index) => {
   const item = document.createElement("li");
    item.className = "product-card";

const title = document.createElement("h2");
    title.textContent = product.name;
    item.append(title);

    const details = document.createElement("p");
    details.textContent = product.displayDetails();
    item.append(details);

   const kindDetails = document.createElement("p");
    if (product instanceof PhysicalProduct) {
    kindDetails.textContent = `Weight: ${product.formattedWeight}`;
    } else if (product instanceof DigitalProduct) {
      kindDetails.textContent = `File size: ${product.formattedFileSize}`;
    }
    item.append(kindDetails);

    const finalPrice = document.createElement("p");
   finalPrice.className = "final-price";
    finalPrice.textContent = `Final price: $${calculateTax(product).toFixed(2)}`;
 item.append(finalPrice);

    const removeButton = document.createElement("button");
  removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${product.name}`);
   removeButton.addEventListener("click", () => {
      products.splice(index, 1);
      renderProducts();
    });
    item.append(removeButton);

    productListElement.append(item);
  });
}

productTypeSelect.addEventListener("change", updateMeasurementLabel);

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const sku = skuInput.value.trim();
const name = nameInput.value.trim();
  const price = priceInput.valueAsNumber;
  const measurement = measurementInput.valueAsNumber;

if (!sku || !name || !Number.isFinite(price) || !Number.isFinite(measurement)) {
    productForm.reportValidity();
    return;
  }

 if (productTypeSelect.value === "physical") {
    products.push(new PhysicalProduct(sku, name, price, measurement));
  } else {
    products.push(new DigitalProduct(sku, name, price, measurement));
  }

  productForm.reset();
  updateMeasurementLabel();
  renderProducts();
  skuInput.focus();
});

updateMeasurementLabel();
renderProducts();
