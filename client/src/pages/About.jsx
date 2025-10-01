

import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-4 lg:px-4 bg-amber-50 min-h-screen w-full">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-20 animate-slide-in-scale">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 tracking-tight">
            Capturing Your Story with Passion
          </h1>
          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
            I'm Pappu, a dedicated professional photographer with over a
            decade of experience specializing in weddings, preweddings, and
            portraits. My approach combines creativity, technical expertise, and a
            deep commitment to preserving your most cherished moments. Every
            click of the shutter is an opportunity to tell your unique story
            through breathtaking visuals that resonate for a lifetime.
          </p>
          <div className="mt-10 flex justify-center">
            <div className="relative group">
              <div className="w-14 h-14 bg-amber-500 rounded-full transition-transform duration-500 group-hover:scale-125 group-hover:rotate-45"></div>
              <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-3xl transition-transform duration-500 group-hover:scale-110">↓</span>
            </div>
          </div>
        </div>

        {/* Polaroid Images Section */}
        <div className="relative h-[28rem] mb-20">
          <div className="absolute left-4 sm:left-8 lg:left-16 top-0 transform -rotate-10 animate-parallax-up" style={{ animationDelay: "0.2s" }}>
            <div className="bg-white p-3 shadow-2xl rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-amber-300/70 hover:-rotate-2">
              <img
                src="/src/assets/about1.jpg"
                alt="Photographer capturing a portrait"
                className="w-80 h-auto object-cover rounded-md"
              />
            </div>
          </div>
          <div className="absolute left-1/3 top-24 transform rotate-8 animate-parallax-up" style={{ animationDelay: "0.4s" }}>
            <div className="bg-white p-3 shadow-2xl rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-amber-300/70 hover:rotate-2">
              <img
                src="/src/assets/about3.jpg"
                alt="Golden hour landscape"
                className="w-80 h-auto object-cover rounded-md"
              />
            </div>
          </div>
          <div className="absolute right-4 sm:right-8 lg:right-16 top-0 transform -rotate-8 animate-parallax-up" style={{ animationDelay: "0.6s" }}>
            <div className="bg-white p-3 shadow-2xl rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-amber-300/70 hover:-rotate-2">
              <img
                src="/src/assets/about2.jpg"
                alt="Editorial fashion shoot"
                className="w-80 h-auto object-cover rounded-md"
              />
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 px-4 sm:px-4 lg:px-4">
  {/* Text */}
  <div className="flex flex-col justify-center space-y-6 animate-slide-in-left-scale">
    <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
      Freezing Time, Telling Stories
    </h2>
    <p className="text-gray-600 text-lg leading-relaxed">
      Photography is my way of preserving the essence of a moment. From the soft glow of a sunset to the raw emotion in a portrait, I use light, composition, and creativity to craft images that resonate. With over a decade of experience, I specialize in creating timeless visuals for clients worldwide, blending technical expertise with an artistic vision.
    </p>
  </div>

  {/* Image Grid */}
  <div className="grid grid-cols-2 gap-6 animate-slide-in-right-scale">
    <img
      src="/src/assets/potriate4.jpg"
      alt="Desert landscape at dusk"
      className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-lg"
    />
    <img
      src="/src/assets/potriate3.jpg"
      alt="River reflecting twilight"
      className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-lg"
    />
    <img
      src="/src/assets/potriate.jpg"
      alt="Candid couple moment"
      className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-lg"
    />
    <img
      src="/src/assets/marriage4.jpg"
      alt="Vibrant wildflower field"
      className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-110 hover:shadow-lg"
    />
  </div>
</div>


        {/* CTA and Social */}
        <div className="text-center animate-slide-in-up-scale px-4 sm:px-4 lg:px-4">
          <Link
            to="/booking"
            className="inline-block bg-amber-600 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-500 hover:bg-amber-700 hover:scale-105 shadow-lg hover:shadow-amber-400/50"
          >
            Book a Session →
          </Link>
          {/* <a
            href="https://twitter.com/yourphotostudio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-900 hover:text-amber-600 mx-3 transition-transform duration-300 hover:scale-110"
          >
            <svg className="w-8 h-8 inline" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a> */}
          <a
            href="https://instagram.com/gayathri_valmiki"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-900 hover:text-amber-600 mx-3 transition-transform duration-300 hover:scale-110"
          >
            <svg className="w-8 h-8 inline" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.981-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.948-.196-4.354-2.617-6.78-6.981-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes slideInScale {
          0% {
            opacity: 0;
            transform: translateY(-40px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slide-in-scale {
          animation: slideInScale 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes parallaxUp {
          0% {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-parallax-up {
          animation: parallaxUp 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes slideInLeftScale {
          0% {
            opacity: 0;
            transform: translateX(-40px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        .animate-slide-in-left-scale {
          animation: slideInLeftScale 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes slideInRightScale {
          0% {
            opacity: 0;
            transform: translateX(40px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        .animate-slide-in-right-scale {
          animation: slideInRightScale 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
        @keyframes slideInUpScale {
          0% {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slide-in-up-scale {
          animation: slideInUpScale 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          will-change: opacity, transform;
        }
      `}</style>
    </section>
  );
}