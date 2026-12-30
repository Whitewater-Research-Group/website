import React from 'react';
import researchesData from '../content/researches.json';

const Researches = () => {
  const { heading, subheading, viewMoreText, viewMoreLink, projects } = researchesData;

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-4">
          <h2 className="text-4xl font-bold text-gray-800">{heading}</h2>
        </div>

        <p className="mt-4 text-center text-gray-600 text-lg max-w-2xl mx-auto">
          {subheading}
        </p>

        {/* Research Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {projects.map((research, index) => (
            <ResearchCard
              key={research.id || index}
              research={research}
            />
          ))}
        </div>

        {/* View More Button */}
        {viewMoreText && (
          <div className="text-center mt-16">
            <a
              href={viewMoreLink || "#"}
              className="group inline-block relative px-8 py-4 bg-[#E07A5F] text-white rounded-lg shadow-lg 
                hover:bg-[#E07A5F] focus:outline-none focus:ring-2 focus:ring-[#E07A5F] 
                transform transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {viewMoreText}
                <svg
                  className="w-4 h-4 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

const ResearchCard = ({ research }) => {
  return (
    <div
      className="group relative bg-white rounded-xl shadow-md overflow-hidden 
        transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
    >
      <a href={research.link || "#"} className="block">
        {/* Image with Hover Zoom and Gradient Overlay */}
        <div className="relative">
          <img
            src={research.image}
            alt={research.title}
            className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          {research.category && (
            <div className="absolute bottom-4 left-4 z-10">
              <span className="inline-block px-3 py-1 bg-[#E07A5F] text-white text-sm rounded-full shadow-lg">
                {research.category}
              </span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6">
          <h3
            className="text-xl font-semibold text-gray-800 
            group-hover:text-[#E07A5F] transition-colors duration-300"
          >
            {research.title}
          </h3>
          <p className="mt-3 text-gray-600 line-clamp-3">{research.description}</p>
        </div>
      </a>
    </div>
  );
};

export default Researches;
