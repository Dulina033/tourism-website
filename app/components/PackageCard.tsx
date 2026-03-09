"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, DollarSign } from "lucide-react";
import { TourPackage } from "../types";

interface Props {
  package: TourPackage;
  index: number;
}

const PackageCard: React.FC<Props> = ({ package: pkg, index }) => {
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
          src={pkg.image}
          alt={pkg.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          {pkg.name}
        </h3>

        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center text-gray-600 dark:text-gray-300">
            <Clock className="w-4 h-4 mr-1" />
            <span className="text-sm">{pkg.duration}</span>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-300">
            <DollarSign className="w-4 h-4 mr-1" />
            <span className="text-sm font-semibold">${pkg.price}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {pkg.description}
        </p>

        <Link
          href={`/packages/${pkg.id}`}
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold"
        >
          View Details <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default PackageCard;
