import { Routes, Route } from "react-router";
import Layout from "./Layout.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import BookDetail from "./pages/BookDetail.jsx";
import Search from "./pages/Search.jsx";
import NotFound from "./pages/NotFound.jsx";

// TODO 1: nest every route inside one layout route, so the nav shows on every page:
//   /            Home      (use index)
//   /books       Books
//   /books/:id   BookDetail
//   /search      Search
//   anything else: NotFound (path="*")
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
