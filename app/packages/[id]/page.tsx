"use client";
import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { destinations, tourPackages } from "../../data/mockData";
import { motion } from "framer-motion";
import PackageCard from "../../components/PackageCard";

export default function DestinationDetailPage() {
  const params = useParams();
  const destination = destinations.find((d) => d.id === Number(params.id));

  if (!destination) {
    return (
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="pt-24 text-center">
          <h1 className="text-2xl">Destination not found</h1>
        </div>
        <Footer />
      </main>
    );
  }

  // Find packages related to this destination (filter by name contains destination name)
  const relatedPackages = tourPackages.filter((pkg) =>
    pkg.name
      .toLowerCase()
      .includes(destination.name.split(",")[0].toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative h-[50vh]">
        <div className="absolute inset-0">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {destination.name}
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {destination.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Back Button */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Link
          href="/destinations"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700"
        >
          ← Back to Destinations
        </Link>
      </section>

      {/* Destination Info */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            About {destination.name}
          </h2>
          <p className="text-gray-700 dark:text-gray-200 text-lg leading-relaxed">
            {destination.description} This beautiful destination offers
            unforgettable experiences, rich cultural heritage, and stunning
            natural beauty. Whether youre looking for adventure, relaxation, or
            cultural immersion, {destination.name} has something for everyone.
          </p>
        </div>
      </section>

      {/* Related Tour Packages */}
      {relatedPackages.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Tour Packages in {destination.name.split(",")[0]}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPackages.map((pkg, index) => (
              <PackageCard key={pkg.id} package={pkg} index={index} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
