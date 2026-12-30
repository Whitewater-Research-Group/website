import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Users, Mail, Link2, Twitter } from 'lucide-react';
import aboutData from "../../content/about.json";

function About() {
  const [hoveredId, setHoveredId] = useState(null);
  const { heading, subheading, researchers } = aboutData;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Users className="w-10 h-10 text-[#E07A5F]" />
              <h2 className="text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#E07A5F] to-[#ee4415]">
                {heading}
              </h2>
            </div>
            <p className="text-lg lg:text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
              {subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {researchers.map((researcher, index) => (
              <div
                key={researcher.id || index}
                className="group relative bg-white rounded-xl shadow-md overflow-hidden 
                  transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                onMouseEnter={() => setHoveredId(researcher.id || index)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <img
                    src={researcher.image}
                    alt={researcher.name}
                    className="w-full h-64 object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 group-hover:text-[#E07A5F] 
                    transition-colors duration-300">
                    {researcher.name}
                  </h3>
                  <p className="text-[#E07A5F] font-medium mt-1">{researcher.role}</p>
                  <p className="mt-3 text-gray-600 text-sm line-clamp-2">{researcher.bio}</p>

                  <div className="mt-6 flex items-center gap-4">
                    <a href={`mailto:${researcher.email}`} 
                       className="text-gray-600 hover:text-[#E07A5F] transition-colors">
                      <Mail className="w-5 h-5" />
                    </a>
                    <a href={`https://twitter.com/${researcher.twitter?.replace('@', '')}`} 
                       target="_blank" rel="noreferrer"
                       className="text-gray-600 hover:text-[#E07A5F] transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href={`https://${researcher.website?.replace(/^https?:\/\//, '')}`} 
                       target="_blank" rel="noreferrer"
                       className="text-gray-600 hover:text-[#E07A5F] transition-colors">
                      <Link2 className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
