import React from "react";

type Feature = {
  title: string;
  desc: string;
};

export default function FeaturesSection({ features }: { features: Feature[] }) {
  return (
    <section className="w-full max-w-5xl mx-auto mt-20 mb-8 px-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="bg-zinc-900/80 rounded-xl p-6 flex flex-col items-start shadow-lg border border-zinc-800 hover:border-accent transition duration-300 ease-in-out group"
          >
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent transition-colors duration-300">
              {f.title}
            </h3>
            <p className="text-zinc-400 text-base font-normal leading-relaxed">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
