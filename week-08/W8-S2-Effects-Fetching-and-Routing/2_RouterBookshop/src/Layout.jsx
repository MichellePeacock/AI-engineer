import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink> · <NavLink to="/books">Books</NavLink> · <NavLink to="/search">Search</NavLink>
        </nav>
      </header>
      <main>
        {/* The matching child route renders here */}
        <Outlet />
      </main>
    </>
  );
}
