import * as path from "node:path";
import * as cdk from "aws-cdk-lib/core";
import { LambdaIntegration, RestApi } from "aws-cdk-lib/aws-apigateway";
import { Runtime } from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";

export class ProductApiStack extends cdk.Stack {
  public readonly getProduct: NodejsFunction;
  public readonly insertProduct: NodejsFunction;
  public readonly options: NodejsFunction;
  public readonly queryProducts: NodejsFunction;
  public readonly updateProduct: NodejsFunction;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.getProduct = new NodejsFunction(this, "GetProduct", {
      runtime: Runtime.NODEJS_24_X,
      entry: path.join(__dirname, "../lambda_code/get-product.ts"),
      handler: "handler",
    });

    this.insertProduct = new NodejsFunction(this, "InsertProduct", {
      runtime: Runtime.NODEJS_24_X,
      entry: path.join(__dirname, "../lambda_code/insert-product.ts"),
      handler: "handler",
    });

    this.options = new NodejsFunction(this, "Options", {
      runtime: Runtime.NODEJS_24_X,
      entry: path.join(__dirname, "../lambda_code/options.ts"),
      handler: "handler",
    });

    this.queryProducts = new NodejsFunction(this, "QueryProducts", {
      runtime: Runtime.NODEJS_24_X,
      entry: path.join(__dirname, "../lambda_code/query-products.ts"),
      handler: "handler",
    });

    this.updateProduct = new NodejsFunction(this, "UpdateProduct", {
      runtime: Runtime.NODEJS_24_X,
      entry: path.join(__dirname, "../lambda_code/update-product.ts"),
      handler: "handler",
    });

    // Create API Gateway and wire it to Lambda
    const api = new RestApi(this, "ProductsAPI", {
      deployOptions: { stageName: "dev" },
    });

    const products = api.root.addResource("products");
    products.addMethod("GET", new LambdaIntegration(this.queryProducts));
    products.addMethod("POST", new LambdaIntegration(this.insertProduct));
    products.addMethod("OPTIONS", new LambdaIntegration(this.options));

    const productById = products.addResource("{id}");
    productById.addMethod("GET", new LambdaIntegration(this.getProduct));
    productById.addMethod("PUT", new LambdaIntegration(this.updateProduct));
    productById.addMethod("OPTIONS", new LambdaIntegration(this.options));

    // Print the API endpoint after deployment
    new cdk.CfnOutput(this, "ProductsApiUrl", { value: api.url });
  }
}
