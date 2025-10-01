import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-[80px]">
      {/* Hero Section */}
      <section
        className="relative min-h-[calc(100vh-80px)] bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('/src/assets/prewedding2.jpg')`, // Local asset retained
        }}
      >
        <div className="relative text-center text-white z-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto animate-hero-slide">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 tracking-tight leading-tight drop-shadow-lg">
  Capture the moment. It lives forever in a frame.
</h1>

          
          <Link
            to="/booking"
            className="inline-block bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Book Your Session
          </Link>
        </div>
      </section>

      {/* Intro Section with Cross Image Layout */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 text-center mb-12 animate-fade-in">
            Your Story, Our Vision
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto text-center mb-16 leading-relaxed">
            We specialize in capturing your most precious moments with creativity and elegance, from weddings to vibrant events.
          </p>

          {/* Cross Image Layout */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Images Container */}
            <div className="relative w-full lg:w-1/2 h-[600px]">
              <img
                src="/src/assets/marriage3.jpg"
                alt="Wedding Photography"
                className="absolute top-0 left-0 w-64 h-80 object-cover rounded-xl shadow-lg transform rotate-6 animate-slide-in-left group-hover:scale-105 transition-all duration-500"
              />
              <img
                src="/src/assets/other 2.jpg"
                alt="Portrait Photography"
                className="absolute bottom-0 right-0 w-64 h-80 object-cover rounded-xl shadow-lg transform -rotate-6 animate-slide-in-right group-hover:scale-105 transition-all duration-500"
              />
              <img
                src="/src/assets/prewedding.jpg"
                alt="Event Photography"
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-96 object-cover rounded-xl shadow-xl border-4 border-amber-200 animate-pop-in group-hover:scale-105 transition-all duration-500"
              />
            </div>
            {/* Text Content */}
            <div className="w-full lg:w-1/2 space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-2xl font-semibold text-amber-900 mb-4">Weddings</h3>
                <p className="text-gray-600 leading-relaxed">
                  Immortalize the romance and joy of your special day with our elegant and artistic photography.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-2xl font-semibold text-amber-900 mb-4">Portraits</h3>
                <p className="text-gray-600 leading-relaxed">
                  Reveal your unique personality through our timeless, high-quality portraits.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-2xl font-semibold text-amber-900 mb-4">Events</h3>
                <p className="text-gray-600 leading-relaxed">
                  Capture the energy and excitement of your events with vibrant, dynamic imagery.
                </p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 mt-12">
            <Link
              to="/gallery"
              className="text-amber-600 font-semibold text-lg hover:text-amber-800 transition-colors duration-300 px-6 py-3 rounded-full border border-amber-600 hover:border-amber-800"
            >
              Explore Our Gallery
            </Link>
            <Link
              to="/contact"
              className="bg-amber-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-amber-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section with Cross Image Layout and Animations */}
     <section className="py-20 bg-amber-50">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
      {/* Cross Image Layout */}
      <div className="relative w-full lg:w-1/2 h-[600px]">
        <img
          src="/src/assets/potriate3.jpg"
          alt="Client 1"
          className="absolute top-0 right-0 w-64 h-80 object-cover rounded-xl shadow-lg transform -rotate-6 animate-slide-in-right"
        />
        <img
          src="/src/assets/Marriage 1.jpg"
          alt="Client 2"
          className="absolute bottom-0 left-0 w-64 h-80 object-cover rounded-xl shadow-lg transform rotate-6 animate-slide-in-left"
        />
      </div>

      {/* Content */}
      <div
        className="w-full lg:w-1/2 space-y-6 animate-fade-in"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <p className="text-gray-600 italic mb-4">
            Photography is not just about pictures; it’s about freezing
            emotions, telling stories, and creating memories that last a
            lifetime.
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <p className="text-gray-600 italic mb-4">
            We blend creativity with professionalism to capture authentic
            moments—whether it’s the joy of a wedding, the intimacy of a
            portrait, or the vibrance of an event.
          </p>
        </div>
        
      </div>
    </div>
  </div>
</section>



      {/* Custom Animations */}
      <style jsx>{`
        @keyframes heroSlide {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-hero-slide {
          animation: heroSlide 0.8s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.6s ease-out;
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px) rotate(6deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) rotate(6deg);
          }
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px) rotate(-6deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) rotate(-6deg);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out;
        }
        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-pop-in {
          animation: popIn 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}