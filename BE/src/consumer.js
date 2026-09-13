// import "dotenv/config";
// import {
//   SQSClient,
//   ReceiveMessageCommand,
// } from "@aws-sdk/client-sqs";

// const sqs = new SQSClient({
//   region: process.env.AWS_REGION,
// });

// const command = new ReceiveMessageCommand({
//   QueueUrl: process.env.SQS_QUEUE_URL,
//   MaxNumberOfMessages: 1,
//   WaitTimeSeconds: 0,
// });

// const result = await sqs.send(command);

// console.log(result.Messages);