import { useState } from "react";
import { FaPlay, FaPlus, FaCheck } from "react-icons/fa";

export default function Row({ title, items, onToggleWatchlist }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="my-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-2">{title}</h2>
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="relative flex-shrink-0 w-40 sm:w-48 cursor-pointer transition-transform duration-300"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <img
              src={item.poster}
              alt={item.title}
              className={`w-full h-60 sm:h-72 object-cover rounded-lg shadow-md border-2 border-transparent transition-all duration-300 ${
                hoveredIndex === index ? "scale-105 border-white z-10" : ""
              }`}
            />

            {hoveredIndex === index && (
              <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between p-2 bg-black bg-opacity-40 rounded-lg">
                <div className="flex justify-center items-center h-full">
                  <button className="bg-white text-black rounded-full p-3 flex items-center justify-center text-lg hover:scale-110 transition-transform">
                    <FaPlay />
                  </button>
                </div>

                <div className="absolute top-2 right-2">
                  <button
                    onClick={() => onToggleWatchlist(item)}
                    className="bg-black/70 text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors"
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
