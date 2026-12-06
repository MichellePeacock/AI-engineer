const mongoose = require("mongoose");
const Product = require("../models/product");

describe("validation (no database needed)", () => {
  test("a valid product passes", async () => {
    await expect(new Product({ name: "Dice", price: 4.5, category: "game" }).validate()).resolves.toBeUndefined();
  });

  test("name and price are required", async () => {
    const error = new Product({}).validateSync();
    expect(error.errors.name).toBeDefined();
    expect(error.errors.price).toBeDefined();
  });

  test("name is trimmed", () => {
    expect(new Product({ name: "  Dice  ", price: 1 }).name).toBe("Dice");
  });

  test("price can't be negative", () => {
    expect(new Product({ name: "Dice", price: -1 }).validateSync().errors.price).toBeDefined();
  });

  test("category must be on the list, and defaults to gadget", () => {
    expect(new Product({ name: "Dice", price: 1, category: "car" }).validateSync().errors.category).toBeDefined();
    expect(new Product({ name: "Dice", price: 1 }).category).toBe("gadget");
  });

  test.each([0, 6, 3.5])("rejects a rating of %p", (rating) => {
    const error = new Product({ name: "Dice", price: 1, reviews: [{ rating }] }).validateSync();
    expect(error).toBeDefined();
  });

  test("averageRating is the mean, or null with no reviews", () => {
    expect(new Product({ name: "Dice", price: 1, reviews: [{ rating: 4 }, { rating: 5 }] }).averageRating).toBe(4.5);
    expect(new Product({ name: "Dice", price: 1 }).averageRating).toBeNull();
  });
});

describe("database", () => {
  beforeAll(() => mongoose.connect(process.env.MONGODB_URI_TEST));
  beforeEach(() => Product.deleteMany({}));
  afterAll(() => mongoose.disconnect());

  test("saves and finds a product with its reviews", async () => {
    await Product.create({ name: "Dice", price: 4.5, category: "game", reviews: [{ rating: 5, text: "Great" }] });
    const found = await Product.findOne({ name: "Dice" });
    expect(found.reviews).toHaveLength(1);
    expect(found.reviews[0].text).toBe("Great");
  });

  test("finds products by review rating", async () => {
    await Product.create({ name: "Dice", price: 4.5, reviews: [{ rating: 5 }] });
    await Product.create({ name: "Cards", price: 3, reviews: [{ rating: 2 }] });
    const top = await Product.find({ "reviews.rating": { $gte: 4 } });
    expect(top.map((p) => p.name)).toEqual(["Dice"]);
  });
});
