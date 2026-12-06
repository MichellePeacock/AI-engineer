import { Link } from "react-router";
import { findBook } from "../data/books.js";

export default function BookDetail() {
  // TODO 2: read the id from the URL with useParams(), and look the book up with findBook(id).
  //   If there's no such book, render <h1>Book not found</h1> and a link back to /books.
  //   Otherwise render <h1>{book.title}</h1>, then the author and year.
  return <h1>Book detail</h1>;
}
