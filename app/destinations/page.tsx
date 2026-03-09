"use client";
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PackageCard from "../components/PackageCard";
import { tourPackages } from "../data/mockData";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";

export default function PackagesPage() {
  const [filter, setFilter] = useState("all");

  const filteredPackages =
    filter === "all"
      ? tourPackages
      : tourPackages.filter((pkg) => {
          if (filter === "under2000") return pkg.price < 2000;
          if (filter === "2000to3000")
            return pkg.price >= 2000 && pkg.price <= 3000;
          if (filter === "over3000") return pkg.price > 3000;
          return true;
        });

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-blue-600 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tour Packages</h1>
          <p className="text-xl opacity-90">Choose your perfect getaway</p>
        </motion.div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Filter className="w-5 h-5 mr-2 text-gray-600 dark:text-gray-300" />
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              Filter by price:
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg transition ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("under2000")}
              className={`px-4 py-2 rounded-lg transition ${
                filter === "under2000"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
              }`}
            >
              Under $2000
            </button>
            <button
              onClick={() => setFilter("2000to3000")}
              className={`px-4 py-2 rounded-lg transition ${
                filter === "2000to3000"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
              }`}
            >
              $2000 - $3000
            </button>
            <button
              onClick={() => setFilter("over3000")}
              className={`px-4 py-2 rounded-lg transition ${
                filter === "over3000"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
              }`}
            >
              Over $3000
            </button>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg, index) => (
            <PackageCard key={pkg.id} package={pkg} index={index} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
