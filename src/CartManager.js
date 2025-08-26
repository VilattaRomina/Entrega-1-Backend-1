import fs from "fs/promises";
import { randomUUID } from "crypto";

export default class CartManager {
  constructor(path) {
    this.path = path;
  }

  async readFile() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async writeFile(data) {
    await fs.writeFile(this.path, JSON.stringify(data, null, 2));
  }

  async createCart() {
    const carts = await this.readFile();
    const newCart = {
      id: randomUUID(),
      products: []
    };

    carts.push(newCart);
    await this.writeFile(carts);
    return newCart;
  }

  async getCartById(id) {
    const carts = await this.readFile();
    return carts.find((c) => c.id === id);
  }

  async addProductToCart(cartId, productId) {
    const carts = await this.readFile();
    const cartIndex = carts.findIndex((c) => c.id === cartId);

    if (cartIndex === -1) return null;

    const productIndex = carts[cartIndex].products.findIndex(
      (p) => p.product === productId
    );

    if (productIndex !== -1) {
      carts[cartIndex].products[productIndex].quantity++;
    } else {
      carts[cartIndex].products.push({
        product: productId,
        quantity: 1
      });
    }

    await this.writeFile(carts);
    return carts[cartIndex];
  }
}