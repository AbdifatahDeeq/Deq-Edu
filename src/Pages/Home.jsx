import React from "react";
import { NavLink } from "react-router";

const services = [
  {
    title: "Website Development",
    description:
      "We build modern, responsive, and high-performing websites tailored to your business needs.",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRlY2h8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Design Maintenance",
    description:
      "Keep your website and branding fresh with regular design updates and improvements.",
    image:
      "https://plus.unsplash.com/premium_photo-1683120966127-14162cdd0935?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHRlY2h8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Consulting",
    description:
      "Expert advice on digital strategy, UX, and business growth to maximize your online impact.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRlY2h8ZW58MHx8MHx8fDA%3D",
  },
];

export const Home = () => {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-32">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Deq-Company: Your Digital Partner
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            We create websites, maintain designs, and provide consulting
            services to help your business succeed online.
          </p>
          <div className="flex justify-center gap-4">
            <NavLink
              to="#services"
              className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-50"
            >
              Our Services
            </NavLink>
            <NavLink
              to="/contact"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700"
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition transform"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2 text-indigo-700">
                    {service.title}
                  </h3>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">How We Work</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2">1. Consultation</h3>
              <p className="text-gray-600">
                We understand your business needs and goals to create a
                strategy.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2">2. Implementation</h3>
              <p className="text-gray-600">
                Our team develops websites and updates designs efficiently.
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2">3. Optimization</h3>
              <p className="text-gray-600">
                We maintain, analyze, and consult to ensure maximum impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-lg mb-6">
          Contact Deq-Company today and let's build your online presence
          together.
        </p>
        <NavLink
          to="/contact"
          className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-50"
        >
          Get in Touch
        </NavLink>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 text-center">
        <p>© 2025 Deq-Company. All rights reserved.</p>
        <div className="mt-4 space-x-6">
          <NavLink to="/about" className="hover:text-white">
            About
          </NavLink>
          <NavLink to="/contact" className="hover:text-white">
            Contact
          </NavLink>
          <NavLink to="/services" className="hover:text-white">
            Services
          </NavLink>
        </div>
      </footer>
    </div>
  );
};
