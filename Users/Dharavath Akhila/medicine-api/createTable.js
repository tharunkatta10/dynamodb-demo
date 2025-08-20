// createTable.js

import { DynamoDBClient, CreateTableCommand } from "@aws-sdk/client-dynamodb";

// Set up the DynamoDB client
const client = new DynamoDBClient({ region: "ap-south-1" }); // 👈 change region if needed

// Define the table parameters
const params = {
  TableName: "Medicines",
  KeySchema: [{ AttributeName: "medicineId", KeyType: "HASH" }],
  AttributeDefinitions: [{ AttributeName: "medicineId", AttributeType: "S" }],
  BillingMode: "PAY_PER_REQUEST", // 👈 on-demand pricing, no need to define throughput
};

// Async function to create the table
async function createTable() {
  try {
    const result = await client.send(new CreateTableCommand(params));
    console.log("✅ Table created successfully:", result);
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
}

createTable();

