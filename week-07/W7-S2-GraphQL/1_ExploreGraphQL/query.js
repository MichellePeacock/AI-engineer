// Usage: node query.js FR
const ENDPOINT = "https://countries.trevorblades.com/graphql";

const QUERY = `
  query Country($code: ID!) {
    country(code: $code) {
      name
      capital
      emoji
    }
  }
`;

async function main() {
  const code = (process.argv[2] ?? "GB").toUpperCase();

  // TODO 1: POST to ENDPOINT with JSON { query: QUERY, variables: { code } }
  // TODO 2: if response isn't ok, print the status and stop
  // TODO 3: if the body has an errors array, print the first message and stop
  // TODO 4: if data.country is null, print "No country with code ..."
  // TODO 5: otherwise print e.g.  France (Paris)
}

main();
