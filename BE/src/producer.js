// import "dotenv/config";
// import {
//   SQSClient,
//   SendMessageCommand,
// } from "@aws-sdk/client-sqs";

// const sqs = new SQSClient({
//   region: process.env.AWS_REGION,
// });

// const command = new SendMessageCommand({
//   QueueUrl: process.env.SQS_QUEUE_URL,
//   MessageBody: JSON.stringify({
//     type: "USER_CREATED",
//     userId: 123,
//     name: "Tan",
//   }),
// });

// const result = await sqs.send(command);

// console.log("Message sent");
// console.log("MessageId:", result.MessageId);