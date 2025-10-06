"use client";
import React from "react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to <span className="text-blue-600">ShopEase</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-8">
          Discover the best deals on premium quality products crafted for your
          everyday comfort and style. Simple, elegant, and made just for you.
        </p>
        <Link
          href="/contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
        >
          Get in Touch
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            Why Choose <span className="text-blue-600">ShopEase?</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Products",
                desc: "Our products are made with the highest quality materials for lasting comfort and durability.",
              },
              {
                title: "Fast Delivery",
                desc: "Enjoy quick and reliable delivery right to your doorstep with every order.",
              },
              {
                title: "Customer Satisfaction",
                desc: "We prioritize your happiness and strive to make every purchase a pleasant experience.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-blue-600 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-blue-600 text-white text-center py-20 px-6">
        <h2 className="text-3xl font-bold mb-4">Stay Connected</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Join our newsletter to get exclusive offers, product updates, and
          inspiration delivered straight to your inbox.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition"
        >
          Contact Us
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 border-t mt-10">
        © {new Date().getFullYear()} ShopEase — Designed with simplicity & care.
      </footer>
    </div>
  );
};

export default HomePage;
