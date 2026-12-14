import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { resourcesData } from '../data/resourcesData';

export default function Resources() {
  const [search, setSearch] = useState('');

  const filteredResources = resourcesData.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section className="bg-gradient-to-br from-blue-800 to-blue-700 text-white py-16 px-[8%]">
        <span className="bg-yellow-400 text-black px-3 py-2 rounded text-sm">
          Learning Center
        </span>

        <h1 className="text-4xl font-bold mt-6">Educational Resources</h1>

        <p className="mt-4 text-lg max-w-2xl">
          Explore trusted educational resources about judicial integrity, human
          rights and fair trials.
        </p>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">
          Explore Our Resources
        </h2>

        <p className="text-gray-600 mb-6">
          Find useful information from international organizations.
        </p>

        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg mb-8 bg-white"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border-t-4 border-yellow-500 shadow-md transition-transform duration-300 hover:-translate-y-1.5"
            >
              <span className="text-sm text-yellow-600 font-bold">
                {item.category}
              </span>

              <h3 className="text-xl font-bold text-blue-900 mt-3">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3 leading-7">{item.description}</p>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-800 hover:bg-blue-900 text-white px-4 py-2.5 rounded-md mt-4 transition-colors"
              >
                Visit Resource
              </a>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No resources found.</p>
        )}

        <section className="bg-blue-900 text-white text-center p-10 rounded-xl mt-12">
          <h2 className="text-2xl font-bold text-yellow-400">
            Knowledge Builds Justice
          </h2>

          <p className="mt-4">
            Education helps people understand their rights and the importance of
            a fair justice system.
          </p>

          <Link
            to="/quiz"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded mt-6 transition-colors"
          >
            Test Your Knowledge
          </Link>
        </section>
      </main>
    </>
  );
}
