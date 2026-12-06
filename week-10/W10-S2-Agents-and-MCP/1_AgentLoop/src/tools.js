// Tools for an inbox assistant. sideEffect: true means the tool changes something in the
// real world, so a human must approve each call.
function createInboxTools(inbox, outbox) {
  return {
    list_emails: {
      definition: {
        name: "list_emails",
        description: "List the emails in the inbox: id, from, subject and body.",
        input_schema: { type: "object", properties: {} },
      },
      sideEffect: false,
      handler: () => inbox,
    },
    send_email: {
      definition: {
        name: "send_email",
        description: "Send an email. Always needs the user's approval.",
        input_schema: {
          type: "object",
          properties: { to: { type: "string" }, subject: { type: "string" }, body: { type: "string" } },
          required: ["to", "subject", "body"],
        },
      },
      sideEffect: true,
      handler: ({ to, subject, body }) => {
        outbox.push({ to, subject, body });
        return { sent: true, to };
      },
    },
  };
}

module.exports = { createInboxTools };
