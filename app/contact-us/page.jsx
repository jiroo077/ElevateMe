export default function ContactUs() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-white/20">
        
     
        <div className="bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 text-white p-8 flex flex-col justify-center border-r border-white/10">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="mb-6 text-gray-300 leading-relaxed">
            We'd love to hear from you. Fill out the form or reach us using the details below.
          </p>
          <ul className="space-y-4">
            <li>
              <span className="font-semibold text-gray-200">Email:</span>{" "}
              <span className="text-gray-300">darkblaze@gmail.com</span>
            </li>
            <li>
              <span className="font-semibold text-gray-200">Phone:</span>{" "}
              <span className="text-gray-300">+91-1234567890</span>
            </li>
            <li>
              <span className="font-semibold text-gray-200">Address:</span>{" "}
              <span className="text-gray-300">11 Main Street, Delhi, INDIA</span>
            </li>
          </ul>
        </div>

   
        <form className="p-8 space-y-4 text-white">
          <h3 className="text-2xl font-semibold mb-4">Send us a message</h3>
          
          <div>
            <label className="block mb-1 text-gray-300">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-white/20 border border-white/30 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-white/20 border border-white/30 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Message</label>
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full bg-white/20 border border-white/30 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-md hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
