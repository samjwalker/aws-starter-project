import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { createResponse, getProduct } from "./catalog";

export const handler = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  try {
    const productId = event.pathParameters?.id;

    if (!productId) {
      return createResponse(400, { error: "Product ID required" });
    }

    const product = getProduct(productId);

    if (!product) {
      return createResponse(404, { error: "Product not found" });
    }

    return createResponse(200, product);
  } catch (err) {
    console.error("Error:", err);
    return createResponse(500, { error: "Internal server error" });
  }
};
