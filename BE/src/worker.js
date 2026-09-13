import {
  SQSClient,
  ReceiveMessageCommand,
  DeleteMessageCommand,
} from "@aws-sdk/client-sqs";
import "dotenv/config";

const sqs = new SQSClient({
  region: process.env.AWS_REGION,
});

async function poll() {
  while (true) {
    try {
      const result = await sqs.send(
        new ReceiveMessageCommand({
          QueueUrl: process.env.SQS_QUEUE_URL,
          MaxNumberOfMessages: 10,
          WaitTimeSeconds: 20,
          AttributeNames: ["ApproximateReceiveCount"],
        })
      );

      const messages = result.Messages ?? [];

      if (messages.length === 0) {
        console.log("No messages...");
        continue;
      }

      for (const message of messages) {
        try {
          const receiveCount =
            message.Attributes?.ApproximateReceiveCount;

          console.log("\n====================");
          console.log("Received:", message.MessageId);
          console.log("Receive count:", receiveCount);
          console.log("Body:", message.Body);


          // =========================
          // PROCESS MESSAGE
          // =========================

        throw new Error("Processing failed!");
          console.log("Processing success");

          // =========================
          // DELETE ONLY ON SUCCESS
          // =========================

          await sqs.send(
            new DeleteMessageCommand({
              QueueUrl: process.env.SQS_QUEUE_URL,
              ReceiptHandle: message.ReceiptHandle,
            })
          );

          console.log("Deleted:", message.MessageId);
          console.log("====================\n");
        } catch (error) {
          console.error(
            "Processing failed:",
            message.MessageId,
            error.message
          );

          // KHÔNG DeleteMessage
          // SQS sẽ tự làm message visible lại
          // sau khi Visibility Timeout hết.
        }
      }
    } catch (error) {
      console.error("SQS error:", error.message);

      // Chỉ sleep khi chính request tới SQS bị lỗi
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

poll();