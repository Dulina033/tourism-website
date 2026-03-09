"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Destination } from "../types";

interface Props {
  destination: Destination;
  index: number;
}

const DestinationCard: React.FC<Props> = ({ destination, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          {destination.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {destination.description}
        </p>
       <Link
  href={`/destinations/${destination.id}`}  // This should point to the detail page
  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold"
>
  View Details <ArrowRight className="w-4 h-4 ml-1" />
</Link>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
