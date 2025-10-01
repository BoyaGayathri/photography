
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-100 py-12">
      <div className="container mx-auto px-4 sm:px-4 lg:px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Navigation Links */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h3 className="text-xl font-semibold text-amber-200">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/booking"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Book a Session
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/testimonials"
                  className="hover:text-amber-300 transition-colors duration-300"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-xl font-semibold text-amber-200">Contact Us</h3>
            <p>My Photography Studio</p>
            <p>Email: <a href="mailto:info@myphotostudio.com" className="hover:text-amber-300 transition-colors duration-300">info@myphotostudio.com</a></p>
            <p>Phone: <a href="tel:+1234567890" className="hover:text-amber-300 transition-colors duration-300">+1 (234) 567-890</a></p>
            <p>Address: 123 Memory Lane, Art City, AC 12345</p>
          </div>

          {/* Social Media Links */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-xl font-semibold text-amber-200">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <a
                href="https://instagram.com/myphotostudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors duration-300"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com/myphotostudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors duration-300"
              >
                Facebook
              </a>
              {/* <a
                href="https://twitter.com/myphotostudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors duration-300"
              >
                Twitter
              </a> */}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-amber-200 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          &copy; 2025 My Photography Studio. All rights reserved.
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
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
          will-change: opacity;
        }
      `}</style>
    </footer>
  );
}


// import React from "react";
// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="bg-black text-amber-100 py-12">
//       <div className="container mx-auto px-4 sm:px-4 lg:px-4 max-w-7xl">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
//           {/* Navigation Links */}
//           <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
//             <h3 className="text-xl font-semibold text-amber-200">Explore</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link
//                   to="/"
//                   className="hover:text-amber-300 transition-colors duration-300"
//                 >
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/gallery"
//                   className="hover:text-amber-300 transition-colors duration-300"
//                 >
//                   Gallery
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/booking"
//                   className="hover:text-amber-300 transition-colors duration-300"
//                 >
//                   Book a Session
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/contact"
//                   className="hover:text-amber-300 transition-colors duration-300"
//                 >
//                   Contact
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/testimonials"
//                   className="hover:text-amber-300 transition-colors duration-300"
//                 >
//                   Testimonials
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Contact Information */}
//           <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
//             <h3 className="text-xl font-semibold text-amber-200">Contact Us</h3>
//             <p>My Photography Studio</p>
//             <p>Email: <a href="mailto:info@myphotostudio.com" className="hover:text-amber-300 transition-colors duration-300">info@myphotostudio.com</a></p>
//             <p>Phone: <a href="tel:+1234567890" className="hover:text-amber-300 transition-colors duration-300">+1 (234) 567-890</a></p>
//             <p>Address: 123 Memory Lane, Art City, AC 12345</p>
//           </div>

//           {/* Social Media Links */}
//           <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
//             <h3 className="text-xl font-semibold text-amber-200">Follow Us</h3>
//             <div className="flex justify-center md:justify-start space-x-4">
//               <a
//                 href="https://instagram.com/myphotostudio"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-amber-300 transition-colors duration-300"
//               >
//                 Instagram
//               </a>
//               <a
//                 href="https://facebook.com/myphotostudio"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-amber-300 transition-colors duration-300"
//               >
//                 Facebook
//               </a>
//               <a
//                 href="https://twitter.com/myphotostudio"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-amber-300 transition-colors duration-300"
//               >
//                 Twitter
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="mt-8 text-center text-sm text-amber-200 animate-fade-in" style={{ animationDelay: "0.4s" }}>
//           &copy; 2025 My Photography Studio. All rights reserved.
//         </div>
//       </div>

//       {/* Custom Animations */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }
//         .animate-fade-in {
//           animation: fadeIn 0.6s ease-out;
//           will-change: opacity;
//         }
//       `}</style>
//     </footer>
//   );
// }