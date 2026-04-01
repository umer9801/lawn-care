'use client';

import { useState } from 'react';

interface GalleryCardProps {
  title: string;
  category: string;
  image: string;
  description: string;
}

export default function GalleryCard({
  title,
  category,
  image,
  description,
}: GalleryCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-80 w-full overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-500" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <div
          className={`transition-all duration-500 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            {category}
          </p>
          <h3 className="mb-3 text-2xl font-bold text-white">{title}</h3>
          <p className="text-sm text-gray-100 leading-relaxed">{description}</p>
        </div>

        {!isHovered && (
          <div className="transition-opacity duration-500">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-sm text-gray-200">{category}</p>
          </div>
        )}
      </div>
    </div>
  );
}
