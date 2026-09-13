import express from "express";
import {
  SQSClient,
  SendMessageCommand,
  ReceiveMessageCommand,
  DeleteMessageCommand,
} from "@aws-sdk/client-sqs";

import cors from "cors";

import "dotenv/config";

const app = express();
app.use(cors()); // Allow all origins
app.use(express.json());
const sqs = new SQSClient({
  region: process.env.AWS_REGION,
});

app.get("/produce", async (req, res) => {
  const command = new SendMessageCommand({
    QueueUrl: process.env.SQS_QUEUE_URL,
    MessageBody: new Date().toISOString()
  });

  const result = await sqs.send(command);

  console.log("Message sent");
  console.log("MessageId:", result.MessageId);

  res.json({ message: result });
});


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
