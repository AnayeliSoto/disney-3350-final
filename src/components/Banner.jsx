import { useState, useEffect } from "react";
import { movies } from "../data";

export default function Banner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const movie = movies[current];

  return (
    <div className="w-full h-96 flex items-center justify-center rounded-lg shadow-lg overflow-hidden">
      <img
        src={movie.banner}
        alt={movie.title}
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  );
}
