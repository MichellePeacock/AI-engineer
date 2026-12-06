// Remove personal data and secrets from text before it's sent to an AI provider.
//
// redact("Email sam@example.com about card 4111 1111 1111 1111")
//   -> { text: "Email [EMAIL] about card [CARD]", found: { apiKey: 0, email: 1, card: 1, niNumber: 0, phone: 0 } }
//
// Work through the patterns in this order, because later ones could match parts of earlier ones:
//   1. apiKey:   sk-ant-... or sk-... keys (20+ characters after the prefix), AKIA... AWS keys, ghp_... GitHub tokens -> [API_KEY]
//   2. email:    anything@anything.tld                                                             -> [EMAIL]
//   3. card:     13 to 19 digits, possibly in groups split by spaces or dashes, that pass luhn()    -> [CARD]
//                (digits that fail the Luhn check, like most order numbers, are left alone)
//   4. niNumber: UK National Insurance numbers like AB 12 34 56 C or AB123456C                    -> [NI_NUMBER]
//   5. phone:    UK numbers like 07700 900123, +44 7700 900123 or 020 7946 0018                   -> [PHONE]

// TODO 1: the Luhn check used by card numbers. Ignore spaces and dashes.
//   From the right, double every second digit; if doubling makes it over 9, subtract 9.
//   The number is valid if the total is a multiple of 10.
function luhn(number) {
  return false;
}

// TODO 2: apply each pattern in order, counting what you replace.
function redact(text) {
  const found = { apiKey: 0, email: 0, card: 0, niNumber: 0, phone: 0 };
  return { text, found };
}

module.exports = { redact, luhn };
