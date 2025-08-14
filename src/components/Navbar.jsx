import { useState, useEffect } from "react";
import {
  FaBars,
  FaTimes,
  FaUserCircle,
  FaHome,
  FaSearch,
  FaPlus,
  FaFilm,
  FaTv,
  FaStar,
} from "react-icons/fa";
import logo from "/assets/logo.svg";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  onSearch,
  showSearch,
  setShowSearch,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      name: "Home",
      icon: <FaHome />,
      action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      name: "Search",
      icon: <FaSearch />,
      action: () => setShowSearch(!showSearch),
    },
    {
      name: "Watchlist",
      icon: <FaPlus />,
      action: () => alert("Show watchlist"),
    },
    { name: "Movies", icon: <FaFilm /> },
    { name: "Series", icon: <FaTv /> },
    { name: "Originals", icon: <FaStar /> },
  ];

  return (
    <nav
      className={`fixed w-full z-50 px-4 sm:px-8 py-2 flex items-center justify-between transition-colors duration-300 ${
        scrolled ? "bg-gray-900/90 backdrop-blur-md" : "bg-gray-900/70"
      }`}
    >
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-8 sm:h-10 mr-4" />
      </div>

      <ul className="hidden md:flex space-x-6 font-semibold text-sm sm:text-base">
        {navItems.map((item) => (
          <li
            key={item.name}
            className="relative cursor-pointer flex items-center space-x-1 group"
            onClick={item.action}
          >
            {item.icon}
            <span className="text-white">{item.name}</span>

            <span className="absolute bottom-0 left-0 h-0.5 bg-white w-0 transition-all duration-300 group-hover:w-full"></span>
          </li>
        ))}
      </ul>

      <div className="flex items-center space-x-4">
        <FaUserCircle className="text-2xl cursor-pointer hidden md:block" />
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {menuOpen && (
        <ul className="absolute top-full left-0 w-full bg-gray-900 flex flex-col items-center space-y-4 py-4 md:hidden">
          {navItems.map((item) => (
            <li
              key={item.name}
              className="relative flex items-center space-x-2 group cursor-pointer text-white"
              onClick={() => {
                if (item.action) item.action();
                setMenuOpen(false);
              }}
            >
              {item.icon}
              <span>{item.name}</span>

              <span className="absolute bottom-0 left-0 h-0.5 bg-white w-0 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
