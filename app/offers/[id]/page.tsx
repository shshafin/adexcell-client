"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Star,
  Shield,
  Zap,
  Award,
  Eye,
  MessageCircle,
  ArrowRight,
  Check,
  Users,
  Lock,
  Smartphone,
  Globe,
  CheckCircle2,
  AlertTriangle,
  Crown,
  Timer,
  BarChart3,
  Verified,
  Trophy,
  Headphones,
  Download,
  RefreshCw,
  Gauge,
} from "lucide-react";
import { scriptsData } from "../ScriptData";
import { Span } from "next/dist/trace";
import { PageWrapper } from "@/components/layout/page-wrapper";

// Mock data - replace with your actual data
// const scriptData = {
//   id: "1",
//   title: "Advanced E-Commerce Empire",
//   image:
//     "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   price: 4500,
//   originalPrice: 8000,
//   rating: 4.9,
//   totalSold: 847,
//   availableQuantity: 3,
//   deliveryTime: "Instant",
//   whatsappNumber: "https://wa.me/1234567890",
//   liveDemo: "https://example.com/demo",
//   offerEnds: "2025-02-15T23:59:59",
// };

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex justify-center gap-2 sm:gap-4">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="text-center">
          <div className="bg-gradient-to-b from-red-500 to-red-600 text-white rounded-lg px-2 py-2 sm:px-3 sm:py-3 min-w-[45px] sm:min-w-[60px] shadow-lg">
            <div className="text-lg sm:text-2xl font-bold leading-none">
              {value.toString().padStart(2, "0")}
            </div>
          </div>
          <div className="text-xs uppercase mt-1 text-gray-600 font-medium">
            {unit}
          </div>
        </div>
      ))}
    </div>
  );
};

export default function PremiumLandingPage({
  params,
}: {
  params: { id: string };
}) {
  const scriptData = scriptsData.find((s) => s.id === params.id);
  console.log(scriptData, "dataa");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const trustBadges = [
    { icon: Shield, text: "SSL Secured", color: "text-green-500" },
    { icon: Award, text: "Award Winning", color: "text-yellow-500" },
    { icon: Users, text: "847+ Happy Clients", color: "text-blue-500" },
    { icon: Verified, text: "Verified Platform", color: "text-purple-500" },
  ];

  const premiumFeatures = [
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description:
        "Perfectly optimized for smartphones, tablets, and desktops with lightning-fast loading",
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description:
        "Military-grade SSL encryption, fraud protection, and secure payment processing",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Real-time sales reports, customer insights, and profit tracking dashboard",
    },
    {
      icon: Globe,
      title: "Multi-Language Ready",
      description:
        "Reach global markets with built-in translation and currency conversion",
    },
    {
      icon: Zap,
      title: "Lightning Performance",
      description:
        "Optimized for speed with 99.9% uptime and instant page loading",
    },
    {
      icon: Headphones,
      title: "VIP Support",
      description:
        "Priority support with dedicated account manager and instant responses",
    },
  ];

  const testimonials = [
    {
      name: "Ahmed Hassan",
      role: "E-commerce Entrepreneur",
      company: "TechVenture BD",
      image:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "This platform completely transformed my business. My revenue jumped from ৳50,000 to ৳2,50,000 per month in just 90 days. The ROI is absolutely incredible!",
      rating: 5,
      verified: true,
      results: "400% Revenue Increase",
    },
    {
      name: "Sarah Khan",
      role: "Digital Store Owner",
      company: "Fashion Empire",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "Best investment I've ever made for my business. The automated features save me 6 hours daily, and sales have tripled. Customer support is outstanding!",
      rating: 5,
      verified: true,
      results: "300% Sales Growth",
    },
    {
      name: "Mahmud Rahman",
      role: "Tech Startup Founder",
      company: "Digital Solutions Ltd",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "Saved me ৳5,00,000 in development costs and 8 months of time. This is not just software - it's a complete business solution that actually works!",
      rating: 5,
      verified: true,
      results: "৳5L+ Saved",
    },
  ];

  const stats = [
    { number: "847+", label: "Success Stories", icon: Trophy },
    { number: "99.9%", label: "Uptime Guarantee", icon: Gauge },
    { number: "24/7", label: "Expert Support", icon: Headphones },
    { number: "4.9/5", label: "Client Rating", icon: Star },
  ];

  const guarantees = [
    {
      icon: RefreshCw,
      title: "30-Day Money Back",
      desc: "Full refund if not satisfied",
    },
    {
      icon: Download,
      title: "Instant Delivery",
      desc: "Get access within 5 minutes",
    },
    {
      icon: Headphones,
      title: "Lifetime Support",
      desc: "Free updates & assistance forever",
    },
    {
      icon: Lock,
      title: "Secure Payment",
      desc: "256-bit SSL encrypted checkout",
    },
  ];

  return (
    <PageWrapper>
      <div className="min-h-screen bg-white overflow-x-hidden">
        {/* Trust Bar */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} />
                <span>✅ Trusted by 847+ Businesses</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} />
                <span>🔒 100% Secure & Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={16} />
                <span>🏆 #1 E-commerce Solution</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23000000%22 fill-opacity=%220.4%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-12 lg:py-20">
              {/* Left Content */}
              <motion.div
                className="space-y-6 lg:space-y-8 text-center lg:text-left"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                style={{ y: heroY }}>
                {/* Trust Badges */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-lg">
                    <CheckCircle2 size={14} />
                    Verified Platform
                  </div>
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-lg">
                    <Crown size={14} />
                    Premium Quality
                  </div>
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-lg">
                    <Trophy size={14} />
                    Award Winner
                  </div>
                </div>

                {/* Headline */}
                <div className="space-y-4">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-gray-900">
                    Launch Your
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                      {" "}
                      Dream Website
                    </span>
                    <br />
                    In Just
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-600">
                      {" "}
                      60 Minutes
                    </span>
                  </h1>
                  <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {scriptData?.description}
                  </p>
                </div>

                {/* Key Benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto lg:mx-0">
                  {scriptData?.features.slice(0, 4).map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 text-left"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}>
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check
                          size={12}
                          className="text-white"
                        />
                      </div>
                      <span className="text-gray-700 text-sm sm:text-base font-medium">
                        {benefit}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Pricing & Urgency */}
                <motion.div
                  className="bg-white/80 backdrop-blur-sm border-2 border-red-200 rounded-2xl p-4 sm:p-6 shadow-xl max-w-2xl mx-auto lg:mx-0"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 }}>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <AlertTriangle
                      size={20}
                      className="text-red-500"
                    />
                    <span className="text-red-600 font-bold text-sm sm:text-base">
                      🔥 LIMITED TIME OFFER - ENDS SOON!
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center">
                    <div className="text-center sm:text-left">
                      {scriptData ? (
                        <>
                          <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900">
                              ৳
                              {Number(
                                scriptData.discountedPrice
                              ).toLocaleString()}
                            </div>
                            <div className="text-lg sm:text-xl text-gray-500 line-through">
                              ৳
                              {Number(
                                scriptData.originalPrice
                              ).toLocaleString()}
                            </div>
                          </div>

                          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-sm font-bold inline-block">
                            Save ৳
                            {(
                              Number(scriptData.originalPrice) -
                              Number(scriptData.discountedPrice)
                            ).toLocaleString()}{" "}
                            (
                            {Math.round(
                              ((Number(scriptData.originalPrice) -
                                Number(scriptData.discountedPrice)) /
                                Number(scriptData.originalPrice)) *
                                100
                            )}
                            % OFF)
                          </div>
                        </>
                      ) : (
                        <div className="text-gray-500 italic">
                          No pricing data available
                        </div>
                      )}
                    </div>

                    <div className="text-center">
                      <div className="text-red-600 font-bold text-sm mb-2">
                        ⏰ Offer Expires In:
                      </div>
                      {scriptData ? (
                        <>
                          <CountdownTimer targetDate={scriptData?.offerEnds} />
                        </>
                      ) : (
                        <span>no data found</span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <p className="text-red-600 font-bold text-sm sm:text-base">
                      ⚡ Only {scriptData?.availableQuantity} Copies Left in
                      Stock!
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm mt-1">
                      Next batch will be ৳45,000 - Secure yours now!
                    </p>
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-2xl mx-auto lg:mx-0">
                  <motion.a
                    href={scriptData?.whatsappNumber}
                    className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}>
                    <MessageCircle size={20} />
                    🚀 Get Now
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </motion.a>

                  <motion.a
                    href={scriptData?.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border-2 border-blue-500 hover:bg-blue-500 text-blue-600 hover:text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}>
                    <Eye size={20} />
                    👀 View Live Demo
                  </motion.a>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm font-medium">
                      {scriptData?.rating}/5 ({scriptData?.totalSold}+ reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm font-medium">
                    <Shield
                      size={16}
                      className="text-green-500"
                    />
                    30-Day Money Back Guarantee
                  </div>
                </div>
              </motion.div>

              {/* Right Content - Product Image */}
              <motion.div
                className="relative order-first lg:order-last"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}>
                <div className="relative group">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
                    <img
                      src={scriptData?.image}
                      alt="E-commerce Platform Preview"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-2 sm:px-4 sm:py-3 rounded-full text-xs sm:text-sm font-bold shadow-lg"
                    animate={{ y: [-5, 5, -5] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}>
                    🔥 Only {scriptData?.availableQuantity} Left!
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-2 sm:px-4 sm:py-3 rounded-full text-xs sm:text-sm font-bold shadow-lg"
                    animate={{ y: [5, -5, 5] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.5,
                    }}>
                    ⚡ {scriptData?.deliveryTime} Delivery
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Social Proof Stats */}
        <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}>
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon
                      size={24}
                      className="text-white"
                    />
                  </div>
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-400 mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-300 text-xs sm:text-sm lg:text-base font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}>
                Everything You Need to
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  {" "}
                  Dominate Online
                </span>
              </motion.h2>
              <motion.p
                className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}>
                Our platform includes every premium feature you need to launch,
                manage, and scale your business empire
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {premiumFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-blue-200"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon
                      size={24}
                      className="text-white"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6 sm:space-y-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
                    Why Smart Entrepreneurs Choose
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                      {" "}
                      Our Platform
                    </span>
                  </h2>
                  <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                    Join thousands of successful business owners who've built
                    thriving online empires with our proven, battle-tested
                    platform.
                  </p>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {scriptData?.features.map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}>
                      <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check
                          size={14}
                          className="text-white"
                        />
                      </div>
                      <span className="text-gray-800 font-medium text-sm sm:text-base">
                        {benefit}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <motion.a
                  href={scriptData?.whatsappNumber}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}>
                  <MessageCircle size={20} />
                  Start Building Your Empire
                  <ArrowRight size={18} />
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Success Story"
                    className="w-full rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
                  <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white">
                    <div className="text-2xl sm:text-3xl font-bold mb-2">
                      400% ROI
                    </div>
                    <div className="text-blue-200 text-sm sm:text-base">
                      Average in 90 days
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}>
                Real Success Stories From{" "}
                <span className="text-yellow-400">Real Entrepreneurs</span>
              </motion.h2>
              <motion.p
                className="text-lg sm:text-xl text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}>
                See how our platform transformed ordinary businesses into
                extraordinary success stories
              </motion.p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 sm:p-8 hover:from-gray-700 hover:to-gray-800 transition-all duration-300 border border-gray-700 hover:border-yellow-400/30"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    {testimonial.verified && (
                      <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Verified size={12} />
                        Verified
                      </div>
                    )}
                  </div>

                  <blockquote className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>

                  <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg p-3 mb-4 sm:mb-6">
                    <div className="text-yellow-400 font-bold text-sm sm:text-base">
                      📈 {testimonial.results}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-yellow-400/30"
                    />
                    <div>
                      <div className="font-bold text-white text-sm sm:text-base">
                        {testimonial.name}
                      </div>
                      <div className="text-yellow-400 text-xs sm:text-sm font-medium">
                        {testimonial.role}
                      </div>
                      <div className="text-gray-400 text-xs">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantees Section */}
        <section className="py-16 sm:py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}>
                Your Success is{" "}
                <span className="text-blue-600">100% Guaranteed</span>
              </motion.h2>
              <motion.p
                className="text-lg sm:text-xl text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}>
                We're so confident in our platform, we back it with iron-clad
                guarantees
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {guarantees.map((guarantee, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 hover:border-blue-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <guarantee.icon
                      size={24}
                      className="text-white"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {guarantee.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {guarantee.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 sm:space-y-8">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Ready to Build Your
                <br />
                <span className="text-yellow-400">Million-Dollar Empire?</span>
              </h2>

              <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Join the exclusive circle of successful entrepreneurs. Your
                digital empire is just one click away.
              </p>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto border border-white/20">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl font-bold mb-2">
                      ৳{scriptData?.discountedPrice.toLocaleString()}
                    </div>
                    <div className="text-blue-200 line-through text-lg sm:text-xl">
                      ৳{scriptData?.originalPrice.toLocaleString()}
                    </div>
                    <div className="text-green-400 font-semibold">
                      Save ৳
                      {scriptData
                        ? (
                            scriptData.originalPrice -
                            scriptData.discountedPrice
                          ).toLocaleString()
                        : "No data"}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-red-300 font-semibold mb-2 text-sm sm:text-base">
                      🔥 Limited Time Offer:
                    </div>
                    {scriptData ? (
                      <>
                        <CountdownTimer targetDate={scriptData?.offerEnds} />
                      </>
                    ) : (
                      <span>no data found</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  {/* WhatsApp Button */}
                  <motion.a
                    href={scriptData?.whatsappNumber}
                    className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-2xl font-semibold text-lg sm:text-xl flex items-center justify-center gap-3 shadow-lg transition-all duration-300 hover:shadow-green-500/30"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <MessageCircle
                      size={24}
                      className="drop-shadow"
                    />
                    <span className="drop-shadow">🚀 Buy Now</span>
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform drop-shadow"
                    />
                  </motion.a>

                  {/* Live Demo Button */}
                  <motion.a
                    href={scriptData?.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden border-2 border-white/40 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-2xl font-semibold text-lg sm:text-xl flex items-center justify-center gap-3 shadow-lg transition-all duration-300 hover:text-blue-900 hover:bg-white"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}>
                    <div className="absolute inset-0 bg-blue-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Eye
                      size={20}
                      className="drop-shadow"
                    />
                    <span className="drop-shadow">👀 View Live Demo</span>
                  </motion.a>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-blue-200 text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <Shield size={18} />
                  <span>🔒 30-Day Money Back Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock size={18} />
                  <span>🛡️ Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Timer size={18} />
                  <span>⚡ Instant Access</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
