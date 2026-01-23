import mongoose from "mongoose";

// creating book schema
const bookSchema = new mongoose.Schema(
  {
    BookName: {
      type: String,
      required: true,
      trim: true,
    },

    BookTitle: {
      type: String,
      required: true,
      trim: true,
    },

    Author: {
      type: String,
      required: true,
      trim: true,
    },

    SellingPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    PublishDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const Book = mongoose.model("books", bookSchema);

export default Book;
