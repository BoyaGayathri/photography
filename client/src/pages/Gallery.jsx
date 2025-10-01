import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  // Updated image data (replaced other events with other shoots, anniversary with engagement)
  const images = [
    {
      id: 1,
      src: "/src/assets/marriage2.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Elegant wedding moments captured with love.",
    },
    {
      id: 2,
      src: "/src/assets/potriate2.jpg",
      alt: "Portrait Photography",
      category: "portrait",
      caption: "Timeless portraits showcasing personality.",
    },
    {
      id: 3,
      src: "/src/assets/other.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 4,
      src: "/src/assets/marriage3.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Romantic wedding scenes in stunning detail.",
    },
    {
      id: 5,
      src: "/src/assets/potriate3.jpg",
      alt: "Portrait Photography",
      category: "portrait",
      caption: "Authentic portraits with emotional depth.",
    },
    {
      id: 6,
      src: "/src/assets/other 2.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Capturing the energy of memorable shoots.",
    },
    {
      id: 7,
      src: "/src/assets/Marriage 1.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Cherished wedding memories in every frame.",
    },
    {
      id: 8,
      src: "/src/assets/potriate4.jpg",
      alt: "Portrait Photography",
      category: "portrait",
      caption: "Striking portraits with a personal touch.",
    },
    {
      id: 9,
      src: "/src/assets/prewedding2.jpg",
      alt: "Prewedding Photography",
      category: "prewedding",
      caption: "Romantic prewedding moments captured beautifully.",
    },
    {
      id: 10,
      src: "/src/assets/engagement1.jpg",
      alt: "Engagement Photography",
      category: "engagement",
      caption: "Timeless engagement moments celebrated through stunning imagery.",
    },
    {
      id: 11,
      src: "/src/assets/prewedding3.jpg",
      alt: "Prewedding Photography",
      category: "prewedding",
      caption: "Enchanting prewedding scenes filled with love.",
    },
    {
      id: 12,
      src: "/src/assets/other3.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 13,
      src: "/src/assets/other4.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 14,
      src: "/src/assets/other5.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 15,
      src: "/src/assets/other6.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 16,
      src: "/src/assets/marriage4.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Cherished wedding memories in every frame.",
    },
    {
      id: 17,
      src: "/src/assets/prewedding4.jpg",
      alt: "Prewedding Photography",
      category: "prewedding",
      caption: "Romantic prewedding moments captured beautifully.",
    },
     {
      id: 18,
      src: "/src/assets/prewedding5.jpg",
      alt: "Prewedding Photography",
      category: "prewedding",
      caption: "Romantic prewedding moments captured beautifully.",
    },
     {
      id:19 ,
      src: "/src/assets/marriage5.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Cherished wedding memories in every frame.",
    },
    {
      id: 20,
      src: "/src/assets/marriage6.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Cherished wedding memories in every frame.",
    },
     {
      id: 21,
      src: "/src/assets/marriage7.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Cherished wedding memories in every frame.",
    },
     {
      id: 22,
      src: "/src/assets/marriage8.jpg",
      alt: "Wedding Photography",
      category: "wedding",
      caption: "Cherished wedding memories in every frame.",
    },
    {
      id: 23,
      src: "/src/assets/engagement2.jpg",
      alt: "Engagement Photography",
      category: "engagement",
      caption: "Timeless engagement moments celebrated through stunning imagery.",
    },
    {
      id: 24,
      src: "/src/assets/engagement3.jpg",
      alt: "Engagement Photography",
      category: "engagement",
      caption: "Timeless engagement moments celebrated through stunning imagery.",
    },
   
    {
      id: 25,
      src: "/src/assets/potriate5.jpg",
      alt: "Portrait Photography",
      category: "portrait",
      caption: "Timeless portraits showcasing personality.",
    },
    {
      id: 26,
      src: "/src/assets/other7.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 27,
      src: "/src/assets/other8.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 28,
      src: "/src/assets/other9.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 29,
      src: "/src/assets/other10.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
    {
      id: 30,
      src: "/src/assets/other11.jpg",
      alt: "Other Shoots Photography",
      category: "other shoots",
      caption: "Vibrant moments from other shoots brought to life.",
    },
  ];

  // Filter images based on selected category
  const filteredImages =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  return (
    <section className="pt-24 pb-16 px-4 sm:px-4 lg:px-4 bg-amber-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-amber-900 mb-8 animate-stagger-text" style={{ animationDelay: "0.1s" }}>
          Our Visual Stories
        </h2>
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12 animate-stagger-text" style={{ animationDelay: "0.3s" }}>
          Dive into our gallery of heartfelt moments, where each image captures the soul of weddings, preweddings, engagements, portraits, and other shoots with artistry and emotion.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["all", "wedding", "prewedding", "engagement", "portrait", "other shoots"].map((category, index) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg animate-scale-in ${
                filter === category
                  ? "bg-amber-600 text-white"
                  : "bg-amber-100 text-amber-900 hover:bg-amber-200"
              }`}
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="relative mb-6 break-inside-avoid group animate-pop-in"
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto rounded-lg shadow-lg object-cover transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-2 group-hover:shadow-amber-300/70"
              />
              <div className="absolute inset-0 bg-amber-900 opacity-0 group-hover:opacity-30 transition-opacity duration-300 rounded-lg"></div>
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-sm font-medium">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/booking"
            className="inline-block bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 animate-bounce-in"
            style={{ animationDelay: "0.5s" }}
          >
            Book Your Session
          </Link>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes staggerText {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-stagger-text {
          animation: staggerText 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes scaleIn {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-pop-in {
          animation: popIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-bounce-in {
          animation: bounceIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
      `}</style>
    </section>
  );
}
