export const handler = async (event) => {
  for (const record of event.Records) {
    const snsEnvelope = JSON.parse(record.body);
    const order = JSON.parse(snsEnvelope.Message);

    console.log("Sending email for order:", order.orderId);
    console.log("User:", order.userId);

    await new Promise((res) => setTimeout(res, 300));

    console.log("Email sent for:", order.orderId);
  }

  return { status: "ok" };
};
