import React from 'react'

export const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white py-16">
        <h1 className="text-5xl font-bold text-center">About Deq-Company</h1>
        <p className="text-center text-lg mt-3 max-w-2xl mx-auto">
          We build beautiful websites, maintain designs, and provide expert
          consulting to help your business grow online.
        </p>
      </header>

      {/* Services Section */}
      <main className="flex-1 container mx-auto px-6 py-16 space-y-16">
        {/* Service 1: Web Development */}
        <section className="bg-white rounded-2xl shadow-lg p-8 md:flex md:items-center md:space-x-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold mb-4">Website Development</h2>
            <p className="text-gray-700">
              Our team creates modern, responsive, and high-performing websites
              that help your business shine online. From landing pages to
              complex web apps, we build solutions tailored to your needs.
            </p>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fHRlY2h8ZW58MHx8MHx8fDA%3D"
              alt="Website Development"
              className="rounded-lg shadow"
            />
          </div>
        </section>

        {/* Service 2: Design Maintenance */}
        <section className="bg-white rounded-2xl shadow-lg p-8 md:flex md:items-center md:space-x-8 md:flex-row-reverse">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold mb-4">Design Maintenance</h2>
            <p className="text-gray-700">
              We keep your website and digital assets up to date, ensuring
              consistency, usability, and modern design standards. Your brand
              stays professional and fresh at all times.
            </p>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0 mx-4">
            <img
              src="https://images.unsplash.com/photo-1508780709619-79562169bc64?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fHRlY2h8ZW58MHx8MHx8fDA%3D"
              alt="Design Maintenance"
              className="rounded-lg shadow"
            />
          </div>
        </section>

        {/* Service 3: Consulting */}
        <section className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-semibold mb-4">Consulting</h2>
          <p className="text-gray-700 mb-6">
            We offer expert advice on digital strategy, user experience, and
            business growth. Our consulting services help you make informed
            decisions and maximize your online impact.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-200">
            Contact Us
          </button>
        </section>
      </main>
    </div>
  );
}
