import React from "react";
import {
  FaUserTie,
  FaPlane,
  FaShuttleVan,
  FaHotel
} from "react-icons/fa";

function Include() {

  const include = [
    {
        icon: <FaUserTie className="text-amber-400 text-xl"/>,
        title: 'Guides',
        description: 'Travel with experienced local guides who know Japan culture, history, hidden gems, and the best places to explore.'
    },
    {
        icon: <FaPlane className="text-amber-400 text-xl"/>,
        title: 'Flights',
        description: 'Round-trip flights are included, making your journey smooth and hassle-free from departure to return.'
    },
    {
        icon: <FaShuttleVan className="text-amber-400 text-xl"/>,
        title: 'Transfers',
        description: 'Comfortable airport and city transfers ensure you can focus on enjoying every moment of the trip.'
    },
    {
        icon: <FaHotel className="text-amber-400 text-xl"/>,
        title: 'Hotels',
        description: 'Stay in carefully selected hotels with daily breakfast, modern amenities, and convenient locations.'
    }
  ]

  return (
    <section 
      className="relative py-24 text-white"
      style={{ top: "-120px" }}
      id="include"
    >
      <div className="w-315 mx-auto px-6">

        <div 
          className="flex items-center gap-5 mt-10">
          <h1 className="whitespace-nowrap font-light tracking-[0.30em] md:text-5xl leading-none">
            WHAT'S INCLUDED
          </h1>

          <div className="h-px bg-white/30 flex-1" />
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-8 mt-15">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {include.map((item, index) => (
                <div
                key={index}
                className="bg-white/5 border border-white/50 rounded-2xl p-6"
                >
                
                <div className="flex gap-3">
                    <div>
                        {item.icon}
                    </div>

                    <h3 className="text-xl font-semibold -translate-y-1">
                        {item.title}
                    </h3>
                </div>

                <p className="text-white/60 text-sm leading-relaxed">
                    {item.description}
                </p>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
}

export default Include;