"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star, Users, Shield, Zap, Award } from "lucide-react";
import { FilterOptions, SortOption } from "@/types/script";
import { scriptsData } from "./ScriptData";
import { CountdownTimer } from "./CountDown";
import { SearchAndFilter } from "./Search";
import { ScriptCard } from "./ScriptCard";
import { PageWrapper } from "@/components/layout/page-wrapper";

function ScriptsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({
    category: "All",
    technology: "All",
    priceRange: [0, 10000],
    difficulty: "All",
    rating: 0,
  });
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  // Filter and sort scripts
  const filteredAndSortedScripts = useMemo(() => {
    let filtered = scriptsData.filter((script) => {
      const matchesSearch =
        script.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        script.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        filters.category === "All" || script.category === filters.category;
      const matchesTechnology =
        filters.technology === "All" ||
        script.technology.includes(filters.technology);
      const matchesPrice =
        script.discountedPrice >= filters.priceRange[0] &&
        script.discountedPrice <= filters.priceRange[1];
      const matchesDifficulty =
        filters.difficulty === "All" ||
        script.difficulty === filters.difficulty;
      const matchesRating = script.rating >= filters.rating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesTechnology &&
        matchesPrice &&
        matchesDifficulty &&
        matchesRating
      );
    });

    // Sort scripts
    switch (sortBy) {
      case "popular":
        filtered.sort((a, b) => b.totalSold - a.totalSold);
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "price-low":
        filtered.sort((a, b) => a.discountedPrice - b.discountedPrice);
        break;
      case "price-high":
        filtered.sort((a, b) => b.discountedPrice - a.discountedPrice);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        filtered.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
    }

    return filtered;
  }, [searchTerm, filters, sortBy]);

  const totalSold = scriptsData.reduce(
    (sum, script) => sum + script.totalSold,
    0
  );
  const averageRating =
    scriptsData.reduce((sum, script) => sum + script.rating, 0) /
    scriptsData.length;

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
          <div className="absolute inset-0 bg-black/20" />

          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                animate={{
                  x: [0, Math.random() * 100 - 50],
                  y: [0, Math.random() * 100 - 50],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}>
                <h1 className="font-bold text-4xl sm:text-5xl lg:text-7xl mb-6 text-white leading-tight">
                  Premium Websites for
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                    {" "}
                    Laravel & Web
                  </span>
                </h1>
                <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 leading-relaxed">
                  🚀 Professional websites with live demos, instant delivery,
                  and lifetime support. Limited-time offers with up to 70% off!
                  Don't miss out on these exclusive deals.
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-wrap justify-center gap-8 mb-12">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">
                    {totalSold}+
                  </div>
                  <div className="text-white/80">Happy Customers</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                  <div className="text-2xl font-bold text-white flex items-center gap-1">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    {averageRating.toFixed(1)}
                  </div>
                  <div className="text-white/80">Average Rating</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">24hr</div>
                  <div className="text-white/80">Fast Delivery</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">100%</div>
                  <div className="text-white/80">Money Back</div>
                </div>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}>
                <motion.a
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  href="https://wa.me/8801827460000?text=I%20want%20to%20explore%20premium%20scripts%20from%20Adexcell"
                  className="inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-gray-900 rounded-full font-bold text-xl shadow-2xl transition-all duration-300">
                  🔥 Get Started Now
                  <ArrowRight size={24} />
                </motion.a>
              </motion.div>

              {/* Urgency Timer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-12">
                <div className="text-white mb-4 text-lg font-semibold">
                  ⏰ Special Offers End In:
                </div>
                <CountdownTimer targetDate="2025-09-28T23:59:59" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  100% Secure
                </h3>
                <p className="text-gray-600">Tested & verified code</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Instant Access
                </h3>
                <p className="text-gray-600">Download immediately</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  24/7 Support
                </h3>
                <p className="text-gray-600">Always here to help</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Premium Quality
                </h3>
                <p className="text-gray-600">Industry standards</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}>
              <SearchAndFilter
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filters={filters}
                setFilters={setFilters}
                sortBy={sortBy}
                setSortBy={setSortBy}
                totalResults={filteredAndSortedScripts.length}
              />
            </motion.div>
          </div>
        </section>

        {/* Scripts Grid */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredAndSortedScripts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedScripts.map((script: any, index: any) => (
                  <ScriptCard
                    key={script.id}
                    script={script}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16">
                <div className="text-6xl mb-4">😢</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  No Offers Found
                </h3>
                <p className="text-gray-600 mb-8">
                  Try adjusting your filters or search terms
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSearchTerm("");
                    setFilters({
                      category: "All",
                      technology: "All",
                      priceRange: [0, 10000],
                      difficulty: "All",
                      rating: 0,
                    });
                  }}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold hover:from-purple-600 hover:to-indigo-600 transition-all">
                  Clear All Filters
                </motion.button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}>
              <h2 className="text-4xl font-bold mb-6">
                Ready to Get Your Premium Website?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join thousands of satisfied customers. Get instant access,
                lifetime updates, and 24/7 support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://wa.me/8801827460000?text=I%20want%20to%20order%20a%20premium%20script"
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-3">
                  💬 Order via WhatsApp
                  <ArrowRight size={20} />
                </motion.a>
                <div className="text-yellow-300 font-semibold">
                  ⚡ Instant delivery • 💰 Money-back guarantee
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}

export default ScriptsPage;
