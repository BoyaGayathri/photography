export default function Contact() {
  return (
    <section className="min-h-screen bg-amber-50 flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute -top-20 -right-20 w-56 h-56 bg-amber-200 rounded-full opacity-40"></div>
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-amber-300 rounded-full opacity-30"></div>

        <h2 className="text-4xl font-bold text-amber-900 mb-6 text-center relative z-10">
          Contact Me
        </h2>

        <div className="space-y-6 relative z-10">
          <div className="flex items-center space-x-4">
            <span className="text-amber-600 text-2xl">📧</span>
            <a
              href="mailto:myphoto@example.com"
              className="text-gray-700 font-medium hover:text-amber-600 transition-colors duration-300"
            >
              myphoto@example.com
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-amber-600 text-2xl">📞</span>
            <a
              href="tel:+919876543210"
              className="text-gray-700 font-medium hover:text-amber-600 transition-colors duration-300"
            >
              +91 98765 43210
            </a>
          </div>

          <p className="text-gray-600 text-center mt-4">
            Feel free to reach out for bookings, inquiries, or collaborations. I’d love to hear from you!
          </p>

          {/* Optional Contact Button */}
          <div className="text-center mt-6">
            <a
              href="mailto:myphoto@example.com"
              className="inline-block bg-amber-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-amber-700 transition-all duration-300 shadow-md"
            >
              Send an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
