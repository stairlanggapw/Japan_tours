import { useState } from "react";
import assets from "../assets/assets"

const CITIES = [
  {
    key: "osaka",
    label: "Days 1–3",
    name: "Osaka",
    description: "Street food, neon nights & friendly locals",
    images: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=220&h=140&fit=crop&q=80",
      assets.osaka,
    ],
  },
  {
    key: "kyoto",
    label: "Days 4–6",
    name: "Kyoto",
    description: "Temples, bamboo forests & tea ceremonies",
    images: [
      assets.kyoto,
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=220&h=140&fit=crop&q=80",
    ],
  },
  {
    key: "tokyo",
    label: "Days 7–10",
    name: "Tokyo",
    description: "Skylines, sushi counters & endless energy",
    images: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=220&h=140&fit=crop&q=80",
      assets.tokyo,
    ],
  },
];

const HIGHLIGHTS = [
  { icon: "🍜", title: "Curated dining", desc: "Hand-picked restaurants from street stalls to omakase counters" },
  { icon: "🏯", title: "Hidden gems", desc: "Off-the-beaten-path spots most tourists never find" },
  { icon: "🚄", title: "Seamless travel", desc: "Shinkansen passes & transport cards, fully arranged" },
  { icon: "📋", title: "Daily briefings", desc: "Morning itinerary cards delivered to your hotel each night" },
];

function CityImage({ src, alt, className = "" }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-xl shadow-2xl ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-white/5 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

function TimelineStop({ city, side, isLast }) {
  return (
    <div className="relative min-h-[180px] right-5 -mt-8">

      {!isLast && (
        <div className="absolute left-1/2 top-5 w-px h-full bg-white/20 -translate-x-1/2" />
      )}

      <div className="absolute left-1/2 top-5 w-4 h-4 bg-white rounded-full -translate-x-1/2 z-20" />

      {side === "left" ? (
        <div className="w-[45%] text-right">
          <span className="block text-white/45 text-xs uppercase tracking-[0.2em]">
            {city.label}
          </span>
          <h3 className="text-white font-semibold">{city.name}</h3>

          <div className="relative mt-4 w-[220px] h-[145px] ml-auto">
            <CityImage
              src={city.images[1]}
              alt={`${city.name} 1`}
              className="absolute -left-4 top-4 w-[150px] h-[190px] z-0 opacity-90"
            />
            <CityImage
              src={city.images[0]}
              alt={`${city.name} 2`}
              className="absolute right-15 top-0 w-[100px] h-[80px] z-20"
            />
          </div>

          <div className="absolute top-7 left-[45%] right-1/2 h-px bg-white/20" />
        </div>
      ) : (
        <div className="ml-auto w-[45%]">
          <span className="block text-white/45 text-xs uppercase tracking-[0.2em]">
            {city.label}
          </span>
          <h3 className="text-white font-semibold">{city.name}</h3>

          <div className="relative mt-4 w-[220px] h-[145px]">
            <CityImage
              src={city.images[0]}
              alt={`${city.name} 1`}
              className="absolute left-6 top-4 w-[150px] h-[190px] z-0 opacity-90"
            />
            <CityImage
              src={city.images[1]}
              alt={`${city.name} 2`}
              className="absolute -right-25 -translate-y-54 w-[100px] h-[80px] z-10"
            />
          </div>

          <div className="absolute top-7 left-1/2 right-[45%] h-px bg-white/20" />
        </div>
      )}
    </div>
  );
}

export default function AboutTheTour() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 text-white" id="about">

      <div className="flex items-center gap-5 mb-16 justify-center">
        <div className="h-px bg-white/30 w-24 md:w-100" />
        <h1 className="whitespace-nowrap font-light tracking-[0.28em] text-3xl md:text-5xl leading-none">
          About the Tour
        </h1>
        <div className="h-px bg-white/30 w-24 md:w-100" />
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-16 items-start">

        <div className="flex flex-col gap-10">

          <div className="flex flex-col gap-6 max-w-xl">
            <p className="text-white/65 leading-relaxed text-base">
              We've planned a simple and convenient 10-day itinerary for your
              trip to Japan. You'll visit three cities:{" "}
              <em className="text-amber-400 not-italic">Osaka, Kyoto, and Tokyo.</em>
            </p>
            <p className="text-white/65 leading-relaxed text-base">
              No need to worry about routes, schedules, or finding places —
              everything is already organized. We'll show you where to go,
              what to see, and where to eat, so you can simply{" "}
              <em className="text-amber-400 not-italic">enjoy the journey.</em>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              { num: "3", label: "Cities" },
              { num: "10", label: "Days" },
              { num: "∞", label: "Memories" },
            ].map(({ num, label }) => (
              <div
                key={label}
                className="bg-white/10 border border-white/20 rounded-full px-5 py-2.5 flex items-center gap-2.5"
              >
                <span className="text-xl font-bold leading-none">{num}</span>
                <span className="text-white/60 text-sm">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 w-[600px]">
            {HIGHLIGHTS.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 flex gap-3 items-start"
              >
                <span className="text-xl flex-shrink-0 mt-0.5">{icon}</span>
                <div>
                  <p className="text-white text-sm font-medium mb-1">{title}</p>
                  <p className="text-white/45 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-1">
            <button className="bg-amber-400 hover:bg-amber-300 transition-colors text-black font-semibold text-sm px-7 py-3 hover:-translate-y-1.5 transition cursor-pointer">
              Book your spot
            </button>
            <button className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5">
              View full itinerary
              <span className="text-base">→</span>
            </button>
          </div>
        </div>

        <div className="lg:pt-2">
          {CITIES.map((city, i) => (
            <TimelineStop
              key={city.key}
              city={city}
              side={i % 2 === 0 ? "left" : "right"}
              isLast={i === CITIES.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
    
  );
}