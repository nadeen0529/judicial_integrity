import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { fairTrialsTopics } from '../data/fairTrialsData';

export default function FairTrials() {
  const [selected, setSelected] = useState(-1);

  return (
    <>
      <section className="bg-gradient-to-br from-blue-800 to-blue-700 text-white py-14 px-[8%]">
        <span className="bg-yellow-400 text-black px-3 py-2 rounded text-sm">
          Rule of Law & Civic Education
        </span>

        <h1 className="text-4xl font-bold mt-6">Fair Trials</h1>

        <p className="mt-4 text-lg max-w-2xl">
          Justice Begins With Fairness. Discover the importance of fair trials,
          equal rights and an independent judiciary.
        </p>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="mb-12">
          <h2 className="text-blue-900 font-bold text-3xl mb-4">
            What is a Fair Trial?
          </h2>

          <p className="text-gray-700 leading-8">
            A fair trial is a fundamental human right that guarantees every
            person a fair, impartial and public hearing before an independent
            court. It ensures that justice is applied equally and that
            everyone&apos;s legal rights are protected.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-blue-900 font-bold text-3xl mb-6">
            Key Principles of Fair Trials
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fairTrialsTopics.map((topic, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border-t-4 border-yellow-500 shadow-md transition-transform duration-300 hover:-translate-y-1.5"
              >
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {topic.title}
                </h3>

                <p className="text-gray-600 leading-7">{topic.description}</p>

                <button
                  className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2.5 rounded-md cursor-pointer mt-5 transition-colors"
                  onClick={() => setSelected(selected === index ? -1 : index)}
                >
                  {selected === index ? 'Show Less' : 'Learn More'}
                </button>

                {selected === index && (
                  <p className="mt-4 p-3 bg-blue-50 rounded text-blue-900">
                    {topic.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm mb-12">
          <h2 className="text-blue-900 font-bold text-3xl mb-5">
            Why Are Fair Trials Important?
          </h2>

          <ul className="space-y-4 text-gray-700">
            <li>
              <strong className="text-blue-900">
                1. Protect Human Rights:{' '}
              </strong>
              They protect individuals from injustice.
            </li>
            <li>
              <strong className="text-blue-900">
                2. Prevent Corruption:{' '}
              </strong>
              They promote fairness and accountability.
            </li>
            <li>
              <strong className="text-blue-900">
                3. Build Public Trust:{' '}
              </strong>
              They strengthen confidence in the justice system.
            </li>
            <li>
              <strong className="text-blue-900">4. Ensure Equality: </strong>
              They guarantee equal treatment before the law.
            </li>
          </ul>
        </section>

        <section className="text-center bg-blue-900 text-white p-10 rounded-xl">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">
            Justice for Everyone
          </h2>

          <p className="leading-7">
            A fair justice system is the foundation of a peaceful and democratic
            society. Protecting fair trials means protecting everyone&apos;s
            rights.
          </p>

          <Link
            to="/resources"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded mt-6 transition-colors"
          >
            Explore Educational Resources
          </Link>
        </section>
      </main>
    </>
  );
}
