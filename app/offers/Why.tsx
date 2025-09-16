import { motion } from "framer-motion";
import {
  Shield,
  Zap,
  HeadphonesIcon,
  Code,
  Clock,
  Award,
  Smartphone,
  Users,
} from "lucide-react";

export const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "All scripts are thoroughly tested and follow security best practices",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for performance with modern coding standards",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Get instant help via WhatsApp whenever you need assistance",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Code,
      title: "Clean Code",
      description:
        "Well-documented, maintainable code that follows industry standards",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Clock,
      title: "Instant Delivery",
      description: "Get your scripts delivered within minutes of purchase",
      color: "from-red-500 to-rose-500",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Production-ready scripts tested by thousands of developers",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description: "All scripts are fully responsive and mobile-optimized",
      color: "from-teal-500 to-green-500",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join our community of developers and get exclusive updates",
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}>
          <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Why Choose Our Scripts?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver premium, production-ready scripts that help you build
            amazing projects faster
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}>
              {/* Icon */}
              <motion.div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ duration: 0.3 }}>
                <feature.icon
                  size={28}
                  className="text-white"
                />
              </motion.div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                initial={false}
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}>
          <motion.a
            href="https://wa.me/8801827460000?text=I%20want%20to%20know%20more%20about%20your%20premium%20scripts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}>
            Start Your Project Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
