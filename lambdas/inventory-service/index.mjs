export const handler = async (event) => {
  for (const record of event.Records) {
    const snsEnvelope = JSON.parse(record.body);
    const order = JSON.parse(snsEnvelope.Message);

    console.log("Updating inventory for order:", order.orderId);
    console.log("Items:", order.items);

    await new Promise((res) => setTimeout(res, 500));

    console.log("Inventory updated for:", order.orderId);
  }

  return { status: "ok" };
};
