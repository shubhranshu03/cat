import React from 'react';

export default function MeetPawtyCats() {
  const cats = [
    {
      name: "Snow",
      video: "/cat1.mp4",
      description: "Snow believes life's too short to nap and has mastered the ancient art of strategic laziness - why run when you can stroll, why stroll when you can nap?"
    },
    {
      name: "Tiger",
      video: "/cat3.mp4",
      description: "Tiger - this tiny whisker has survived war on shoulders, houseplants, and anything that dares to sit still for more than five seconds."
    },
    {
      name: "Poppy",
      video: "/cat6.mp4",
      description: "Peppy the self-appointed welcome committee who believes every moment should be a social event and no human or kitten should ever feel lonely on his watch."
    },
    {
      name: "Vendetta",
      video: "/cat2.mp4",
      description: "Vendetta the kitten who treats every cardboard box like a five star estate in butler and has perfected the art of disappearing the moment anything slightly unpleasant happens."
    },
    {
      name: "Wrangler",
      video: "/cat4.mp4",
      description: "Wrangler proves that big things come in even bigger packages - this chunky boy could probably intimidate a small bear but chooses to spend his days being the softest, most central kitten in the house."
    },
    {
      name: "Motto",
      video: "/cat5.mp4",
      description: "Matts the kitten who has appointed himself an official taste tester for everything ever (and possibly reminds probably shouldn't be) in the entire house."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 py-16 px-4 font-['Comic_Sans_MS',_'Chalkboard_SE',_'Arial_Rounded_MT_Bold',_cursive]">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-black text-center mb-4 text-pink-600">
          Meet the Pawty Cats
        </h1>

        {/* Subtitle */}
        <p className="text-center text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
          Our fabulous feline friends are ready to party! Each cat brings their own unique energy to the stream.
        </p>

        {/* Cat Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cats.map((cat, index) => (
            <div 
              key={index}
              className="bg-[#fdf3f4] rounded-3xl border-3 border-pink-200 p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              {/* Video */}
              <div className="rounded-2xl overflow-hidden mb-4 bg-gray-100">
                <video
                  src={cat.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Cat Name */}
              <h3 className="text-2xl font-black text-center mb-3 text-pink-600">
                {cat.name}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm text-center leading-relaxed">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}