import React from "react";

export const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! We will get back to you shortly.");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white py-16 text-center">
        <h1 className="text-5xl font-bold mb-2">Contact Us</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Get in touch with Deq-Company for website development, design
          maintenance, or consulting services.
        </p>
      </header>

      {/* Main Contact Section */}
      <main className="flex-1 container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-10 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-1 font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  placeholder="Your Message"
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={5}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Company Info */}
          <div className="flex flex-col justify-center space-y-6">
            <h2 className="text-2xl font-semibold mb-4">Our Office</h2>
            <p className="text-gray-700">
              <strong>Deq-Company</strong>
              <br /> 123 Digital Street, Tech City
              <br /> United States
            </p>

            <p className="text-gray-700">
              <strong>Email:</strong> contact@deq-company.com
              <br />
              <strong>Phone:</strong> +1 234 567 890
            </p>

            <p className="text-gray-700">
              We’re available Monday to Friday, 9am to 6pm. Reach out to discuss
              your project, consulting needs, or maintenance inquiries.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 text-center">
        <p>© 2025 Deq-Company. All rights reserved.</p>
      </footer>
    </div>
  );
};
