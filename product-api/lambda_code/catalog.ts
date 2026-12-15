import type { APIGatewayProxyResult } from "aws-lambda";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

const PRODUCTS: Record<string, Product> = {
  prod_001: {
    id: "prod_001",
    name: "Wireless Headphones",
    price: 199.99,
    category: "Electronics",
  },
  prod_002: {
    id: "prod_002",
    name: "USB-C Cable",
    price: 12.99,
    category: "Electronics",
  },
  prod_003: {
    id: "prod_003",
    name: "Ceramic Mug",
    price: 8.49,
    category: "Home Goods",
  },
};

export const createResponse = (
  statusCode: number,
  body: unknown,
): APIGatewayProxyResult => {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
    body: body ? JSON.stringify(body) : "",
  };
};

export const getProduct = (productId: string): Product | undefined => {
  // Returns product from catalog
  return PRODUCTS[productId];
};

export const getAllProducts = (): Product[] => {
  // Returns all products in store
  return Object.values(PRODUCTS);
};

export const getProductsByCategory = (category: string): Product[] => {
  // Returns products matching category (Electronics, Home Goods, etc.)
  return Object.values(PRODUCTS).filter(
    (p) => p.category.toLowerCase() === category.toLowerCase(),
  );
};
