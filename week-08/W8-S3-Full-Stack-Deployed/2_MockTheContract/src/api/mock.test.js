import { contractTests } from "./contract.js";
import { createMockApi } from "./mock.js";

describe("the mock API follows the contract", () => {
  contractTests(() => createMockApi());
});
