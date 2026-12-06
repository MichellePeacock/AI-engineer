// Runs every example in contract.js against the app. Add entries as you build; never edit this runner to make a test pass.
const request = require("supertest");
const { createApp } = require("../src/app");
const contract = require("../contract");

const typeOf = (v) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);
const app = createApp();

describe.each(contract)("$method $path: $name", (c) => {
  test(`returns ${c.status} with the agreed shape`, async () => {
    let req = request(app)[c.method](c.path);
    if (c.headers) req = req.set(c.headers);
    const res = c.body ? await req.send(c.body) : await req;
    expect(res.status).toBe(c.status);
    if (c.shape) {
      for (const [key, type] of Object.entries(c.shape)) expect({ key, type: typeOf(res.body[key]) }).toEqual({ key, type });
    }
    if (c.itemShape) {
      expect(Array.isArray(res.body)).toBe(true);
      for (const item of res.body) {
        for (const [key, type] of Object.entries(c.itemShape)) expect({ key, type: typeOf(item[key]) }).toEqual({ key, type });
      }
    }
  });
});
