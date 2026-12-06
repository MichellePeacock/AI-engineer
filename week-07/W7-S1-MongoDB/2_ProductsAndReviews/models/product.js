const { Schema, model } = require("mongoose");

// TODO 4: a review sub-schema
//   rating: Number, required, min 1, max 5, and a whole number
//     (validate: { validator: Number.isInteger, message: "Rating must be a whole number" })
//   text: String, trimmed, max length 500
const reviewSchema = new Schema({});

const productSchema = new Schema(
  {
    // TODO 1: name: String, required, trimmed
    // TODO 2: price: Number, required, min 0
    // TODO 3: category: String, one of "book", "game", "gadget", default "gadget"
    // TODO 4: reviews: an array of reviewSchema
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

// TODO 5: averageRating virtual: the mean of the review ratings, or null if there are none
// productSchema.virtual("averageRating").get(function () { ... });

module.exports = model("Product", productSchema);
