import { Link } from "react-router";


const Header = () => {
  return (
    <header className=" flex items-center justify-between bg-blue-800 dark:bg-white-50 text-black dark:text-white p-4 ">
      <Link to="/" className="text-2xl font-bold">
        Movie App
      </Link>

      <nav className="space-x-2">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/movies" className="hover:underline">
          Movies
        </Link>
        <button>home</button>
      </nav>

      <ThemeToggle />
    </header>
  );
};

export default Header;
