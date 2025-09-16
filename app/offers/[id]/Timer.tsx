import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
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

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Clock
          size={24}
          className="text-yellow-400"
        />
        <span className="text-white font-bold text-lg uppercase tracking-wide">
          Time Remaining
        </span>
      </div>
      <div className="flex gap-6 justify-center">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1, type: "spring" }}
            className="text-center group"
            whileHover={{ scale: 1.05 }}>
            <div className="bg-gradient-to-br from-white via-gray-100 to-white text-black rounded-2xl p-6 min-w-[80px] shadow-2xl border-2 border-gray-200 group-hover:border-yellow-400 transition-all duration-300">
              <div className="text-4xl font-black mb-2">
                {unit.value.toString().padStart(2, "0")}
              </div>
              <div className="text-sm uppercase tracking-widest font-bold text-gray-700">
                {unit.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
