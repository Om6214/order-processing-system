import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const snsClient = new SNSClient({});

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body);

    const orderEvent = {
      eventType: "ORDER_PLACED",
      orderId: body.orderId,
      userId: body.userId,
      amount: body.amount,
      items: body.items,
      timestamp: new Date().toISOString(),
    };

    await snsClient.send(
      new PublishCommand({
        TopicArn: process.env.SNS_TOPIC_ARN,
        Message: JSON.stringify(orderEvent),
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Order placed successfully",
        orderId: body.orderId,
      }),
    };
  } catch (error) {
    console.error("Order Lambda Error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal server error" }),
    };
  }
};
