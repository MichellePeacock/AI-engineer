const { costOf } = require("./pricing");

// TODO 1: estimate tokens with the rule of thumb for English text: about 4 characters per token.
//   Round up, so "" is 0 tokens and "abcde" is 2.
function estimateTokens(text) {
  return 0;
}

// TODO 2: estimate a whole request: the system prompt plus every message's content,
//   plus 3 tokens of overhead per message for the role markers.
//   conversation looks like { system: "...", messages: [{ role, content }] }; system may be missing.
function estimateConversation(conversation) {
  return 0;
}

// TODO 3: true if the estimated input plus the room reserved for the reply (maxOutput)
//   fits inside the model's context window.
function fitsContext(conversation, { contextWindow, maxOutput }) {
  return true;
}

// TODO 4: drop the oldest messages until the conversation fits. Rules:
//   - keep the system prompt
//   - always keep the last message (the user's current question)
//   - never change the conversation you were given: return a new object
//   - if even the last message alone doesn't fit, throw new Error("Message too long for the context window")
function trimToFit(conversation, limits) {
  return conversation;
}

module.exports = { estimateTokens, estimateConversation, fitsContext, trimToFit, costOf };
