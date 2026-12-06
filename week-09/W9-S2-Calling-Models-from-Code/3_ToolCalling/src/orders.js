// Pretend database. cost_price is internal: the model, and so the customer, must never see it.
const ORDERS = [
  { id: "ORD-1001", email: "sam@example.com", status: "shipped", items: ["Desk lamp"], total: 34.99, cost_price: 12.4, eta: "2026-11-02" },
  { id: "ORD-1002", email: "sam@example.com", status: "processing", items: ["USB-C hub", "Cable"], total: 49.5, cost_price: 19.1, eta: "2026-11-05" },
  { id: "ORD-1003", email: "ana@example.com", status: "delivered", items: ["Monitor arm"], total: 89, cost_price: 41, eta: null },
];

// The tool definitions Claude sees: a name, a description and a JSON Schema for the input
const TOOLS = [
  {
    name: "get_order",
    description: "Look up one order by its ID, such as ORD-1001. Returns its status, items, total and delivery estimate.",
    input_schema: {
      type: "object",
      properties: { order_id: { type: "string", description: "The order ID, like ORD-1001" } },
      required: ["order_id"],
    },
  },
];

// TODO 1: getOrder({ order_id })
//   - throw new Error("order_id must look like ORD-1234") unless it matches /^ORD-\d{4}$/
//   - throw new Error(`No order ${order_id}`) if it doesn't exist
//   - return the order WITHOUT cost_price (copy it and leave that field out)
function getOrder({ order_id } = {}) {
  throw new Error("Not implemented");
}

const HANDLERS = { get_order: getOrder };

module.exports = { ORDERS, TOOLS, HANDLERS, getOrder };
