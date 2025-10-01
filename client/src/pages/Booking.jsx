
// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Booking() {
//   const [dates, setDates] = useState([]);
//   const [form, setForm] = useState({
//     client_name: "",
//     client_email: "",
//     client_phone: "",
//     booking_date: "",
//     event_type: "",
//   });
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   // Auto-dismiss notification after 5 seconds
//   useEffect(() => {
//     if (message || error) {
//       const timer = setTimeout(() => {
//         setMessage("");
//         setError("");
//       }, 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [message, error]);

//   // Fetch available dates from backend
//   useEffect(() => {
//     const fetchDates = async () => {
//       setIsLoading(true);
//       setError("");
//       try {
//         const response = await fetch(
//           "http://localhost:5000/api/users/available-dates",
//           {
//             method: "GET",
//             headers: { "Content-Type": "application/json" },
//           }
//         );
//         if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
//         const data = await response.json();
//         const availableDates = data.filter((d) => d.is_available);
//         setDates(availableDates);

//         if (availableDates.length === 0) {
//           setError("No available dates found in the database.");
//         }
//       } catch (err) {
//         console.error("Error fetching dates:", err.message);
//         setError("Failed to load available dates. Please try again later.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchDates();
//   }, []);

//   // Handle booking submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setError("");
//     setIsLoading(true);

//     try {
//       const response = await fetch(
//         "http://localhost:5000/api/users/booking",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ ...form, status: "pending" }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         setMessage("Booking submitted successfully!");
//         setForm({
//           client_name: "",
//           client_email: "",
//           client_phone: "",
//           booking_date: "",
//           event_type: "",
//         });

//         // Refetch available dates after booking
//         const refetchResponse = await fetch(
//           "http://localhost:5000/api/users/available-dates"
//         );
//         if (refetchResponse.ok) {
//           const updatedDates = await refetchResponse.json();
//           setDates(updatedDates.filter((d) => d.is_available));
//         }
//       } else {
//         setError(data.error || "Something went wrong!");
//       }
//     } catch (err) {
//       setError("Failed to submit booking. Please try again.");
//       console.error("Error submitting booking:", err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Close notification
//   const closeNotification = () => {
//     setMessage("");
//     setError("");
//   };

//   return (
//     <section className="min-h-screen bg-amber-50 py-16 pt-24 px-4">
//       <div className="container mx-auto max-w-6xl">
//         <h2 className="text-4xl md:text-5xl font-bold text-center text-amber-900 mb-6">
//           Reserve Your Moment in Time
//         </h2>
//         <p className="text-lg md:text-xl text-center text-gray-600 max-w-3xl mx-auto mb-12">
//           Book a session with My Photography Studio to capture the essence of your special moments. Select an available date, and let us craft timeless memories filled with emotion and artistry.
//         </p>

//         {/* Toast Notification */}
//         <AnimatePresence>
//           {(message || error) && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95, y: -20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.95, y: -20 }}
//               transition={{ duration: 0.3, ease: "easeOut" }}
//               className={`fixed top-6 right-6 max-w-md w-full p-5 rounded-xl shadow-2xl border-l-4 z-50 ${
//                 message
//                   ? "bg-gradient-to-r from-green-50 to-green-100 border-green-500 text-green-900"
//                   : "bg-gradient-to-r from-red-50 to-red-100 border-red-500 text-red-900"
//               }`}
//               role="alert"
//               aria-live="assertive"
//               aria-atomic="true"
//             >
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   {message ? (
//                     <svg
//                       className="w-7 h-7 mr-3"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M5 13l4 4L19 7"
//                       />
//                     </svg>
//                   ) : (
//                     <svg
//                       className="w-7 h-7 mr-3"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                       />
//                     </svg>
//                   )}
//                   <span className="text-base font-semibold">{message || error}</span>
//                 </div>
//                 <button
//                   onClick={closeNotification}
//                   className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
//                   aria-label="Close notification"
//                 >
//                   <svg
//                     className="w-5 h-5"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                     strokeWidth="2"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M6 18L18 6M6 6l12 12"
//                     />
//                   </svg>
//                 </button>
//               </div>
//               {/* Progress Bar */}
//               {(message || error) && (
//                 <motion.div
//                   className="absolute bottom-0 left-0 h-1"
//                   initial={{ width: "100%" }}
//                   animate={{ width: "0%" }}
//                   transition={{ duration: 5, ease: "linear" }}
//                   style={{ backgroundColor: message ? "#10B981" : "#EF4444" }}
//                 />
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Available Dates */}
//           <div className="bg-white rounded-lg shadow-lg p-6">
//             <h3 className="text-2xl font-semibold text-amber-900 mb-4">
//               Available Dates
//             </h3>
//             {isLoading ? (
//               <div className="flex items-center justify-center">
//                 <svg
//                   className="animate-spin h-6 w-6 text-amber-600 mr-2"
//                   viewBox="0 0 24 24"
//                 >
//                   <circle
//                     className="opacity-25"
//                     cx="12"
//                     cy="12"
//                     r="10"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   ></circle>
//                   <path
//                     className="opacity-75"
//                     fill="currentColor"
//                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                   ></path>
//                 </svg>
//                 <span className="text-gray-600">Loading available dates...</span>
//               </div>
//             ) : error && !dates.length ? (
//               <p className="text-red-600">{error}</p>
//             ) : dates.length > 0 ? (
//               <ul className="space-y-3">
//                 {dates.map((d) => (
//                   <li
//                     key={d.id}
//                     className="flex items-center justify-between p-3 bg-amber-100 rounded-md hover:bg-amber-200 transition-all duration-300"
//                   >
//                     <span className="text-gray-700">
//                       {new Date(d.date).toLocaleDateString("en-US", {
//                         weekday: "long",
//                         year: "numeric",
//                         month: "long",
//                         day: "numeric",
//                       })}
//                     </span>
//                     <button
//                       onClick={() => setForm({ ...form, booking_date: new Date(d.date).toISOString().split("T")[0] })}
//                       className="text-amber-600 hover:text-amber-800 font-semibold transition-colors duration-300"
//                       disabled={isLoading}
//                     >
//                       Select
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p className="text-gray-600">No available dates at the moment.</p>
//             )}
//           </div>

//           {/* Booking Form */}
//           <div className="bg-white rounded-lg shadow-lg p-6">
//             <h3 className="text-2xl font-semibold text-amber-900 mb-4">
//               Booking Form
//             </h3>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label
//                   htmlFor="client_name"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   id="client_name"
//                   placeholder="Enter your name"
//                   className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
//                   value={form.client_name}
//                   onChange={(e) => setForm({ ...form, client_name: e.target.value })}
//                   required
//                   disabled={isLoading}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="client_email"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   id="client_email"
//                   placeholder="Enter your email"
//                   className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
//                   value={form.client_email}
//                   onChange={(e) => setForm({ ...form, client_email: e.target.value })}
//                   required
//                   disabled={isLoading}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="client_phone"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Phone Number
//                 </label>
//                 <input
//                   type="tel"
//                   id="client_phone"
//                   placeholder="Enter your phone number"
//                   className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
//                   value={form.client_phone}
//                   onChange={(e) => setForm({ ...form, client_phone: e.target.value })}
//                   required
//                   disabled={isLoading}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="event_type"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Event Type
//                 </label>
//                 <input
//                   type="text"
//                   id="event_type"
//                   placeholder="Enter event type (e.g., Wedding, Portrait)"
//                   className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
//                   value={form.event_type}
//                   onChange={(e) => setForm({ ...form, event_type: e.target.value })}
//                   required
//                   disabled={isLoading}
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="booking_date"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Booking Date
//                 </label>
//                 <select
//                   id="booking_date"
//                   className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
//                   value={form.booking_date}
//                   onChange={(e) => setForm({ ...form, booking_date: e.target.value })}
//                   required
//                   disabled={isLoading || dates.length === 0}
//                 >
//                   <option value="">Select a date</option>
//                   {dates.map((d) => (
//                     <option key={d.id} value={new Date(d.date).toISOString().split("T")[0]}>
//                       {new Date(d.date).toLocaleDateString("en-US", {
//                         weekday: "long",
//                         month: "short",
//                         day: "numeric",
//                         year: "numeric",
//                       })}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-amber-600 text-white p-3 rounded-md hover:bg-amber-700 transition-all duration-300 font-semibold disabled:bg-amber-400 disabled:cursor-not-allowed"
//                 disabled={isLoading}
//               >
//                 {isLoading ? (
//                   <>
//                     <svg
//                       className="animate-spin h-5 w-5 mr-2 inline-block"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       ></path>
//                     </svg>
//                     Submitting...
//                   </>
//                 ) : (
//                   "Submit Booking"
//                 )}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Booking() {
  const [dates, setDates] = useState([]);
  const [form, setForm] = useState({
    client_name: "",
    client_email: "",
    client_phone: "",
    booking_date: "",
    event_type: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Auto-dismiss notification after 5 seconds
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage("");
        setError("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  // Fetch available dates from backend
  useEffect(() => {
    const fetchDates = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await fetch(
          "http://localhost:5000/api/users/available-dates",
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        const availableDates = data.filter((d) => d.is_available);
        setDates(availableDates);

        if (availableDates.length === 0) {
          setError("No available dates found in the database.");
        }
      } catch (err) {
        console.error("Error fetching dates:", err.message);
        setError("Failed to load available dates. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDates();
  }, []);

  // Handle booking submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/users/booking",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, status: "pending" }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Booking submitted successfully!");
        setForm({
          client_name: "",
          client_email: "",
          client_phone: "",
          booking_date: "",
          event_type: "",
        });

        // Refetch available dates after booking
        const refetchResponse = await fetch(
          "http://localhost:5000/api/users/available-dates"
        );
        if (refetchResponse.ok) {
          const updatedDates = await refetchResponse.json();
          setDates(updatedDates.filter((d) => d.is_available));
        }
      } else {
        setError(data.error || "Something went wrong!");
      }
    } catch (err) {
      setError("Failed to submit booking. Please try again.");
      console.error("Error submitting booking:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Close notification
  const closeNotification = () => {
    setMessage("");
    setError("");
  };

  return (
    <section className="min-h-screen bg-amber-50 py-16 pt-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-amber-900 mb-6">
          Reserve Your Moment in Time
        </h2>
        <p className="text-lg md:text-xl text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Book a session with My Photography Studio to capture the essence of your special moments. Select an available date, and let us craft timeless memories filled with emotion and artistry.
        </p>

        {/* Toast Notification */}
        <AnimatePresence>
          {(message || error) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`fixed top-6 right-6 max-w-md w-full p-5 rounded-xl shadow-2xl border-l-4 z-50 ${
                message
                  ? "bg-gradient-to-r from-green-50 to-green-100 border-green-500 text-green-900"
                  : "bg-gradient-to-r from-red-50 to-red-100 border-red-500 text-red-900"
              }`}
              role="alert"
              aria-live="assertive"
              aria-atomic="true"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {message ? (
                    <svg
                      className="w-7 h-7 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-7 h-7 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                  <span className="text-base font-semibold">{message || error}</span>
                </div>
                <button
                  onClick={closeNotification}
                  className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  aria-label="Close notification"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              {(message || error) && (
                <motion.div
                  className="absolute bottom-0 left-0 h-1"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  style={{ backgroundColor: message ? "#10B981" : "#EF4444" }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Dates */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-amber-900 mb-6">
              Available Dates
            </h3>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <svg
                  className="animate-spin h-6 w-6 text-amber-600 mr-2"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span className="text-gray-600 text-lg">Loading available dates...</span>
              </div>
            ) : error && !dates.length ? (
              <p className="text-red-600 text-center py-8">{error}</p>
            ) : dates.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {dates.map((d) => (
                  <motion.div
                    key={d.id}
                    className="relative bg-amber-50 border border-amber-200 rounded-lg p-4 hover:bg-amber-100 transition-all duration-300 cursor-pointer shadow-sm"
                    whileHover={{ scale: 1.03, shadow: "0 4px 12px rgba(0, 0, 0, 0.1)" }}
                    onClick={() => setForm({ ...form, booking_date: new Date(d.date).toISOString().split("T")[0] })}
                  >
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-500">
                        {new Date(d.date).toLocaleDateString("en-US", {
                          weekday: "short",
                        })}
                      </p>
                      <p className="text-2xl font-bold text-amber-900">
                        {new Date(d.date).toLocaleDateString("en-US", {
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(d.date).toLocaleDateString("en-US", {
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <button
                      className="mt-3 w-full bg-amber-600 text-white text-sm font-semibold py-2 rounded-md hover:bg-amber-700 transition-all duration-300 disabled:bg-amber-400 disabled:cursor-not-allowed"
                      disabled={isLoading}
                      aria-label={`Select date ${new Date(d.date).toLocaleDateString("en-US")}`}
                    >
                      Select
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No available dates at the moment.</p>
            )}
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-amber-900 mb-4">
              Booking Form
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="client_name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="client_name"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                  value={form.client_name}
                  onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label
                  htmlFor="client_email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="client_email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                  value={form.client_email}
                  onChange={(e) => setForm({ ...form, client_email: e.target.value })}
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label
                  htmlFor="client_phone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="client_phone"
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                  value={form.client_phone}
                  onChange={(e) => setForm({ ...form, client_phone: e.target.value })}
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label
                  htmlFor="event_type"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Event Type
                </label>
                <input
                  type="text"
                  id="event_type"
                  placeholder="Enter event type (e.g., Wedding, Portrait)"
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                  value={form.event_type}
                  onChange={(e) => setForm({ ...form, event_type: e.target.value })}
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label
                  htmlFor="booking_date"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Booking Date
                </label>
                <select
                  id="booking_date"
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                  value={form.booking_date}
                  onChange={(e) => setForm({ ...form, booking_date: e.target.value })}
                  required
                  disabled={isLoading || dates.length === 0}
                >
                  <option value="">Select a date</option>
                  {dates.map((d) => (
                    <option key={d.id} value={new Date(d.date).toISOString().split("T")[0]}>
                      {new Date(d.date).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 text-white p-3 rounded-md hover:bg-amber-700 transition-all duration-300 font-semibold disabled:bg-amber-400 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 mr-2 inline-block"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Submit Booking"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* Packages Section */}
<div className="mt-12 px-4">
  <h3 className="text-3xl font-bold text-center text-amber-900 mb-10">
    Photography Packages
  </h3>

  <div className="grid gap-8 md:grid-cols-3">
    {/* Short Session Card */}
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
      <h4 className="text-xl font-semibold text-amber-800 mb-4">
        Short Session
      </h4>
      <p className="text-gray-600 mb-2">2–3 Hours</p>
      <p className="text-gray-600 mb-4">Single Day</p>
      <p className="text-gray-700">
        Perfect for portraits, family shoots, or pre-wedding sessions.  
        Focused and creative — capturing just the right highlights.
      </p>
    </div>

    {/* Half-Day Session Card */}
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
      <h4 className="text-xl font-semibold text-amber-800 mb-4">
        Half-Day Session
      </h4>
      <p className="text-gray-600 mb-2">4–6 Hours</p>
      <p className="text-gray-600 mb-4">Single Day</p>
      <p className="text-gray-700">
        Great for birthdays, engagements, or smaller ceremonies.  
        Covers different moods, locations, and candid moments.
      </p>
    </div>

    {/* Full-Day Session Card */}
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
      <h4 className="text-xl font-semibold text-amber-800 mb-4">
        Full-Day Session
      </h4>
      <p className="text-gray-600 mb-2">8–10 Hours</p>
      <p className="text-gray-600 mb-4">Single Day</p>
      <p className="text-gray-700">
        Designed for weddings and large events.  
        From start to finish, every detail and emotion is captured.
      </p>
    </div>

    {/* Multi-Day Session Card */}
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition md:col-span-3 lg:col-span-1">
      <h4 className="text-xl font-semibold text-amber-800 mb-4">
        Multi-Day Session
      </h4>
      <p className="text-gray-600 mb-2">2–3 Days</p>
      <p className="text-gray-600 mb-4">Extended Coverage</p>
      <p className="text-gray-700">
        Perfect for destination weddings, festivals, or multi-day celebrations.  
        Comprehensive coverage across multiple days to capture every chapter of your story.
      </p>
    </div>
  </div>

  <p className="text-center text-sm text-gray-600 mt-8">
    ✨ Extra hours and additional days can be added on request to ensure every special moment is preserved.
  </p>
</div>

    </section>
    
  );
}