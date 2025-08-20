



// db.js
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({
  region: "ap-south-1", // or your AWS region
  // No endpoint specified — this will use the real AWS service
});

export default client;

