import type { APIGatewayProxyResult } from "aws-lambda";
import { createResponse } from "./catalog";

export const handler = async (): Promise<APIGatewayProxyResult> => {
  // Product updates require persistent storage. You implement this
  // with Amazon DynamoDB in the data module of this learning plan.
  return createResponse(501, {
    error: "NotImplementedError",
    message:
      "PUT /products/{id} is implemented in the data module of this learning plan",
  });
};
