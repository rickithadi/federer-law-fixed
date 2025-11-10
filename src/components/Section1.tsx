import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="bg-brand-4 py-12 px-6 sm:py-16 sm:px-8 lg:py-20 lg:px-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="lg:ml-12">
              <h2 className="text-3xl font-bold text-brand-6 mb-4">{heading}</h2>
              <p className="text-brand-5 leading-relaxed">{content}</p>
              <div className="mt-6 space-y-4">
                {links?.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="inline-flex items-center text-brand-1 hover:text-brand-2 font-medium"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                    {link.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center">
            {images.map((image, index) => (
              <div
                key={index}
                className="w-full max-w-md mx-auto rounded-lg shadow-lg overflow-hidden"
              >
                <img src={image.src} alt={image.alt} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;