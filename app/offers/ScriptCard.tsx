import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Star,
  Clock,
  Users,
  CheckCircle,
  Eye,
  Heart,
} from "lucide-react";
import { Script } from "@/types/script";
import Link from "next/link";

interface ScriptCardProps {
  script: Script;
  index: number;
}

export const ScriptCard: React.FC<ScriptCardProps> = ({ script, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      },
    },
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatTimeLeft = (endDate: string) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  return (
    <motion.div
      variants={cardVariants as any}
      initial="hidden"
      animate="visible"
      className="group relative">
      <motion.div
        whileHover={{
          y: -10,
          rotateX: 5,
          rotateY: 5,
          scale: 1.02,
          transition: { duration: 0.3 },
        }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu perspective-1000 flex flex-col h-full"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)",
          transformStyle: "preserve-3d",
        }}>
        {/* Badges */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-10">
          {script.isHot && (
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              🔥 HOT
            </motion.span>
          )}
          {script.isNew && (
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              ✨ NEW
            </span>
          )}
          {script.isFeatured && (
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              👑 FEATURED
            </span>
          )}
          <motion.span
            animate={{
              backgroundColor:
                script.availableQuantity <= 3 ? "#EF4444" : "#F59E0B",
            }}
            className="text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            {script.availableQuantity <= 3 ? "⚠️" : "📦"}{" "}
            {script.availableQuantity} left
          </motion.span>
        </div>

        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 left-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors">
          <Heart
            size={18}
            className={`transition-colors ${
              isLiked ? "text-red-500 fill-current" : "text-gray-400"
            }`}
          />
        </button>

        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
            src={script.image}
            alt={script.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Icon Overlay */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-indigo-600 p-3 rounded-full shadow-lg">
            <script.icon size={24} />
          </motion.div>

          {/* Quick Stats Overlay */}
          <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-2 rounded-full text-sm font-semibold">
            <Users
              size={14}
              className="inline mr-1"
            />
            {script.totalSold} sold
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-bold text-xl text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
              {script.title}
            </h3>
            <span
              className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ml-2 ${getDifficultyColor(
                script.difficulty
              )}`}>
              {script.difficulty}
            </span>
          </div>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-900">
                {script.rating}
              </span>
            </div>
            <span className="text-gray-500 text-sm">
              ({script.reviews} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-4 line-clamp-2">
            {script.description}
          </p>

          {/* Technology Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {script.technology.slice(0, 3).map((tech: any, idx: any) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-xs font-medium">
                {tech}
              </span>
            ))}
            {script.technology.length > 3 && (
              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-xs font-medium">
                +{script.technology.length - 3} more
              </span>
            )}
          </div>

          {/* Quick Stats */}
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Clock size={14} />
              {script.deliveryTime}
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={14} />
              {script.features.length} features
            </div>
          </div>

          {/* Live Demo */}
          {script.liveDemo && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={script.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold mb-4 hover:text-indigo-800 transition-colors">
              <Eye size={16} />
              View Live Demo
              <ExternalLink size={14} />
            </motion.a>
          )}

          {/* Pricing */}
          <div className="flex items-center gap-3 mb-4">
            <span className="font-bold text-2xl text-indigo-700">
              ৳{script.discountedPrice.toLocaleString()}
            </span>
            <span className="line-through text-gray-400 text-lg">
              ৳{script.originalPrice.toLocaleString()}
            </span>
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold px-3 py-1 rounded-full text-sm shadow-lg">
              {script.discountPercent}% OFF
            </motion.span>
          </div>

          {/* Urgency Timer */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
            <div className="text-red-600 font-semibold text-sm mb-1">
              ⏰ Limited Time Offer!
            </div>
            <div className="text-red-800 text-xs">
              Ends in: {formatTimeLeft(script.offerEnds)}
            </div>
          </div>

          {/* Expandable Details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-gray-100 pt-4 mb-4">
                <p className="text-gray-600 text-sm mb-3">
                  {script.longDescription}
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Key Features:
                  </h4>
                  <ul className="space-y-1">
                    {script.features.map((feature: any, idx: any) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle
                          size={14}
                          className="text-green-500"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="mt-auto space-y-3">
            <Link href={`/offers/${script.id}`}>
              {" "}
              <button className="w-full py-2 text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                View Details
              </button>
            </Link>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={script.whatsappNumber}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl font-bold text-center hover:from-purple-600 hover:to-indigo-600 shadow-lg hover:shadow-xl transition-all duration-300">
              💬 Order Now on WhatsApp
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
