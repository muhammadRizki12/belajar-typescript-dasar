import type { Category, Product } from "../src/type-alias";

describe("Type Alias", () => {
  it("should support in typescript", () => {
    const category: Category = {
      id: 1,
      name: "Electronics",
    };

    const product: Product = {
      id: "p1",
      name: "Smartphone",
      price: 699,
      category: category,
    };

    console.log(category);
    console.log(product);
  });
});
