import { useState } from "react";

const categories = [
  { name: "Disney", demo: "/assets/disney.mp4" },
  { name: "Pixar", demo: "/assets/pixar.mp4" },
  { name: "Marvel", demo: "/assets/marvel.mp4" },
  { name: "Star Wars", demo: "/assets/star-wars.mp4" },
  { name: "National Geographic", demo: "/assets/national-geographic.mp4" },
];

export default function Categories({ onSelect }) {
  const [active, setActive] = useState("Disney");
  const [hovered, setHovered] = useState(null);

  const handleClick = (category) => {
    setActive(category);
    if (onSelect) onSelect(category);
  };

  return (
    <div className="flex justify-center px-4 py-4 bg-gray-900">
      <div className="flex space-x-4 sm:space-x-6 overflow-x-auto scrollbar-hide">
        {categories.map((cat, index) => (
          <div key={cat.name} className="relative flex-shrink-0">
            <button
              className={`relative px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm sm:text-lg font-bold whitespace-nowrap
                transition-colors duration-300
                ${
                  active === cat.name
                    ? "bg-white text-black"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              onClick={() => handleClick(cat.name)}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              {cat.name}

              {/* Demo Video inside button with fade-in + scale */}
              {hovered === index && (
                <video
                  src={cat.demo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute top-0 left-0 w-full h-full object-cover rounded-full z-10
                             opacity-0 scale-90 hover:opacity-100 hover:scale-100
                             transition-all duration-500 ease-out"
                />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
