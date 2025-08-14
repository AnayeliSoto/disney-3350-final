import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Categories from "./components/Categories";
import Row from "./components/Row";
import { movies } from "./data";

export default function App() {
  const [filteredItems, setFilteredItems] = useState(movies);
  const [watchlist, setWatchlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleFilterCategory = (category) => {
    const lower = category.toLowerCase();
    const filtered = movies.filter((movie) =>
      movie.category?.toLowerCase()?.includes(lower)
    );
    setFilteredItems(filtered.length ? filtered : movies);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    const filtered = movies.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredItems(filtered);
  };

  const handleToggleWatchlist = () => {
    console.log(
      "Watchlist:",
      watchlist.map((m) => m.title)
    );
    alert(`Watchlist has ${watchlist.length} items`);
  };

  const toggleMovieInWatchlist = (movie) => {
    if (watchlist.includes(movie)) {
      setWatchlist(watchlist.filter((m) => m !== movie));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar
        movies={movies}
        onSearch={handleSearch}
        onFilterCategory={handleFilterCategory}
        onToggleWatchlist={handleToggleWatchlist}
      />

      <div className="pt-20 sm:pt-24 px-4 sm:px-8">
        <Banner />

        <Categories
          onSelect={(cat) => console.log("Selected category:", cat)}
        />

        <Row
          title="Recommended for You"
          items={filteredItems}
          onToggleWatchlist={toggleMovieInWatchlist}
        />
        <Row
          title="Trending"
          items={filteredItems}
          onToggleWatchlist={toggleMovieInWatchlist}
        />
        <Row
          title="New Releases"
          items={filteredItems}
          onToggleWatchlist={toggleMovieInWatchlist}
        />
      </div>
    </div>
  );
}
