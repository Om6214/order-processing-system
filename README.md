#  Event-Driven Order Processing System (AWS)

This project demonstrates a **real-world, event-driven backend architecture** using AWS managed services.  
It simulates how modern e-commerce systems process orders in a **scalable, decoupled, and fault-tolerant** way.

##  Resources Used

- **API Gateway (HTTP API)** – Public REST endpoint
- **AWS Lambda (Node.js)** – Serverless compute
- **Amazon SNS** – Event broadcasting (fan-out)
- **Amazon SQS** – Message buffering & retries
- **IAM** – Secure role-based permissions
- **CloudWatch** – Logging & monitoring

##  Architecture Overview

![Architecture Diagram](architecture/architecture.png)
### High-Level Flow

1. Client sends an order request via API Gateway
2. API Gateway triggers **Order Lambda**
3. Order Lambda publishes an `ORDER_PLACED` event to **SNS**
4. SNS fans out the event to multiple **SQS queues**
5. Each queue triggers its own Lambda:
   - Payment processing
   - Inventory update
   - Email notification

This ensures **loose coupling**, **independent scaling**, and **fault isolation**.

##  API Details

![API Gateway Test](screenshots/api-gateway-test.png)

### Endpoint

```json
{
  "orderId": "ORD4001",
  "userId": "USER42",
  "amount": 1999,
  "items": [
    { "productId": "P12", "qty": 2 }
  ]
}
```

```
{
  "message": "Order placed successfully",
  "orderId": "ORD4001"
}
```

### API Gateway Test
This confirms:

- API Gateway is reachable

- Order Lambda executes successfully

- Request validation & response handling works

### SNS Fan-out Configuration

![SNS Topic Subscriptions](screenshots/sns-topic.png)

- Single SNS topic: order-placed-topic
- Three SQS subscriptions:
    - payment-queue
    - inventory-queue
    - email-queue

- This enables one-to-many event distribution.

### SQS Queues

![SQS Queues](screenshots/sqs-queues.png)

Each queue:

- Buffers messages independently

- Retries automatically on failure

- Prevents cascading failures across services

### Lambda Execution Logs
![Payment Lambda Logs](screenshots/payment-lambda-logs.png)
- Payment Service : Processes payment independently for each order.

![Inventory Lambda Logs](screenshots/inventory-lambda-logs.png)
- Inventory Service: Updates inventory without depending on payment or email.

![Email Lambda Logs](screenshots/email-lambda-logs.png)
- Email Service: Sends notification emails asynchronously.

