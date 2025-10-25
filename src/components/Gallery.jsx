import { useState } from "react";

export default function Gallery() {
  const [images, setImages] = useState([
    "https://picsum.photos/300/300?1",
    "https://picsum.photos/300/300?2",
  ]);

  const addImage = () => {
    setImages([...images, `https://picsum.photos/300/300?${Date.now()}`]);
  };

  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i > 0 ? i - 1 : i));
  const next = () => setIndex((i) => (i < images.length - 1 ? i + 1 : i));

  return (
    <div className="bg-[#2B2D3A] rounded-2xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-lg bg-black px-4 py-2 rounded-lg">
          Gallery
        </h2>
        <div className="flex gap-2">
          <button
            onClick={addImage}
            className="bg-[#3B3E50] px-4 py-2 rounded-lg hover:bg-[#4B4E60]"
          >
            + Add Image
          </button>
          <button
            onClick={prev}
            className="bg-[#3B3E50] px-3 py-2 rounded-lg hover:bg-[#4B4E60]"
          >
            ←
          </button>
          <button
            onClick={next}
            className="bg-[#3B3E50] px-3 py-2 rounded-lg hover:bg-[#4B4E60]"
          >
            →
          </button>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt="gallery"
            className={`w-36 h-36 rounded-xl object-cover transition-all ${
              idx === index ? "scale-105" : "opacity-70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
