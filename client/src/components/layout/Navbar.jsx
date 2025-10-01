// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="bg-black text-white px-6 py-6 min-h-[80px] flex justify-between items-center shadow-lg">
//       <h1 className="text-2xl font-bold">📸 My Photography</h1>
//       <ul className="flex space-x-8 text-lg">
//         <li>
//           <Link to="/" className="hover:text-gray-400 transition-colors duration-200">
//             Home
//           </Link>
//         </li>
//         <li>
//           <Link to="/about" className="hover:text-gray-400 transition-colors duration-200">
//             About
//           </Link>
//         </li>
//         <li>
//           <Link to="/gallery" className="hover:text-gray-400 transition-colors duration-200">
//             Gallery
//           </Link>
//         </li>
//         <li>
//           <Link to="/booking" className="hover:text-gray-400 transition-colors duration-200">
//             Booking
//           </Link>
//         </li>
//         <li>
//           <Link to="/contact" className="hover:text-gray-400 transition-colors duration-200">
//             Contact
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }


import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white px-6 py-6 min-h-[80px] flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold">📸 My Photography</h1>

      {/* Hamburger Menu Button (Visible on Mobile) */}
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={toggleMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-8 text-lg">
        <li>
          <Link to="/" className="hover:text-gray-400 transition-colors duration-200">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-gray-400 transition-colors duration-200">
            About
          </Link>
        </li>
        <li>
          <Link to="/gallery" className="hover:text-gray-400 transition-colors duration-200">
            Gallery
          </Link>
        </li>
        <li>
          <Link to="/booking" className="hover:text-gray-400 transition-colors duration-200">
            Booking
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-gray-400 transition-colors duration-200">
            Contact
          </Link>
        </li>
      </ul>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-[80px] left-0 w-full bg-black md:hidden flex flex-col items-center space-y-4 py-6"
          >
            <Link
              to="/"
              className="text-lg hover:text-gray-400 transition-colors duration-200"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-lg hover:text-gray-400 transition-colors duration-200"
              onClick={toggleMenu}
            >
              About
            </Link>
            <Link
              to="/gallery"
              className="text-lg hover:text-gray-400 transition-colors duration-200"
              onClick={toggleMenu}
            >
              Gallery
            </Link>
            <Link
              to="/booking"
              className="text-lg hover:text-gray-400 transition-colors duration-200"
              onClick={toggleMenu}
            >
              Booking
            </Link>
            <Link
              to="/contact"
              className="text-lg hover:text-gray-400 transition-colors duration-200"
              onClick={toggleMenu}
            >
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}