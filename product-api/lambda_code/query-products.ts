import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import {
  createResponse,
  getAllProducts,
  getProductsByCategory,
} from "./catalog";

export const handler = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  try {
    const category = event.queryStringParameters?.category;

    const products = category
      ? getProductsByCategory(category)
      : getAllProducts();

    return createResponse(200, products);
  } catch (err) {
    console.error("Error:", err);
    return createResponse(500, { error: "Internal server error" });
  }
};
