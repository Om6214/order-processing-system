export const handler = async (event) => {
  for (const record of event.Records) {
    
    const snsEnvelope = JSON.parse(record.body);
    const order = JSON.parse(snsEnvelope.Message);

    console.log("Processing payment for order:", order.orderId);
    console.log("Amount:", order.amount);

    await new Promise((res) => setTimeout(res, 1000));

    console.log("Payment successful for:", order.orderId);
  }

  return { status: "ok" };
};
