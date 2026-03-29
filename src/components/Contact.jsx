let Contact = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6 py-12">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-amber-600 mb-6 text-center">
        Contact Us
      </h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-[1000px]">
        {/* Contact Info */}
        <div className="bg-white shadow-lg rounded-xl p-8 space-y-4">
          <p className="text-amber-600 font-semibold text-lg">
            We would love to hear from you!
          </p>
          <div className="text-gray-700">
            📞 <span className="font-medium">+91 1234567890</span>
          </div>
          <div className="text-gray-700">
            ✉️ <span className="font-medium">foodwebsite@gmail.com</span>
          </div>
          <div className="text-gray-700">
            📍 <span className="font-medium">Coimbatore, India</span>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow-lg rounded-xl p-8 space-y-4">
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
            ></textarea>
            <button
              type="submit"
              className="bg-amber-500 text-white py-2 rounded hover:bg-amber-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
