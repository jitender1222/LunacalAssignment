import { useState } from "react";

const tabs = ["About Me", "Experiences", "Recommended"];

export default function AboutTabs() {
  const [active, setActive] = useState("About Me");

  return (
    <div className="bg-[#2B2D3A] rounded-2xl p-6 shadow-md">
      <div className="flex gap-4 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              active === tab
                ? "bg-black text-white shadow-md"
                : "bg-transparent text-gray-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="text-gray-300 leading-relaxed h-40 overflow-y-auto">
        {active === "About Me" && (
          <>
            <p>
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
              working at this awesome company for 3 years now.
            </p>
            <p className="mt-3">
              I was born and raised in Albany, NY & have been living in Santa
              Carla for the past 10 years my wife Tiffany and my 4 year old twin
              daughters - Emma and Ella...
            </p>
          </>
        )}
        {active === "Experiences" && <p>Experience details go here...</p>}
        {active === "Recommended" && <p>Recommended section content...</p>}
      </div>
    </div>
  );
}
