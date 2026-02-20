"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const memories = [
  { src: "/image1.jpg", text: "The day I fell for you 💖" },
  { src: "/image2.jpg", text: "Our favorite coffee date ☕" },
  { src: "/image3.jpg", text: "That sunset we'll never forget 🌅" },
  { src: "/image4.jpg", text: "You look beautiful here 🌸" },
  { src: "/image5.jpg", text: "My favorite smile in the world 😊" },
  { src: "/image6.jpg", text: "Forever to go... 💕" },
];

export default function BirthdayPage() {
  const memorySection = useRef<HTMLDivElement>(null);
  const [showLetter, setShowLetter] = useState(false);
  const [loading, setLoading] = useState(true);

  const scrollToSecond = () => {
    memorySection.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Simulate loading for 1.5 seconds
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const letterText = "A celebration of everything you are.";

  return (
    <div className="relative bg-gradient-to-tr from-[#fff1f2] via-[#ffe4e6] to-[#fecdd3] min-h-screen overflow-x-hidden font-sans antialiased">
      {/* Global Styles */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Poppins:wght@300;400&display=swap");

        :root {
          --font-fancy: "Dancing Script", cursive;
          --font-serif: "Playfair Display", serif;
          --font-sans: "Poppins", sans-serif;
        }

        .fancy-title {
          font-family: var(--font-fancy);
        }
        .serif-text {
          font-family: var(--font-serif);
        }
        .body-text {
          font-family: var(--font-sans);
        }

        @keyframes floatUp {
          0% {
            transform: translateY(110vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-20vh) translateX(40px);
            opacity: 0;
          }
        }

        .floating-element {
          position: fixed;
          bottom: -10%;
          animation: floatUp 18s linear infinite;
          z-index: 5;
          pointer-events: none;
        }
      `}</style>

      {/* Floating emojis */}
      <div className="fixed inset-0 pointer-events-none z-[5]">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="floating-element"
            style={{
              left: `${(i * 7) % 100}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${12 + (i % 8)}s`,
              fontSize: `${15 + (i % 5) * 5}px`,
            }}
          >
            {["🌸", "💖", "✨", "💕", "🌷", "💗", "☁️", "🕊️"][i % 8]}
          </span>
        ))}
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-rose-50/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
                transition: {
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "mirror",
                },
              }}
              className="text-6xl sm:text-8xl animate-bounce"
            >
              💖
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Content */}
      <div
        className={`relative z-10 ${loading ? "pointer-events-none select-none" : ""}`}
      >
        {/* Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="fancy-title text-5xl sm:text-7xl md:text-9xl text-rose-600 mb-4"
          >
            Happy Birthday,
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="serif-text italic text-3xl sm:text-4xl md:text-6xl text-rose-500 mb-8"
          >
            Beautiful
          </motion.h2>

          <div className="flex flex-wrap justify-center max-w-sm sm:max-w-md mb-10 overflow-hidden">
            {letterText.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.5, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: "spring",
                  damping: 12,
                  stiffness: 200,
                  delay: i * 0.03,
                }}
                className="body-text text-rose-400/80 tracking-widest uppercase text-[10px] sm:text-xs md:text-sm inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </div>

          <Button
            onClick={scrollToSecond}
            className="bg-white hover:bg-rose-50 text-rose-500 border border-rose-100 px-8 sm:px-10 py-4 sm:py-6 rounded-full shadow-lg transition-all duration-500 hover:scale-105 text-sm sm:text-base"
          >
            SEE OUR STORY
          </Button>
        </section>

        {/* Memories Section */}
        <section
          ref={memorySection}
          className="min-h-screen py-20 sm:py-32 px-4 sm:px-6 flex flex-col items-center"
        >
          <h2 className="serif-text italic text-3xl sm:text-4xl md:text-5xl text-rose-700 mb-12 sm:mb-16 text-center">
            Moments with you...
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 max-w-6xl w-full">
            {memories.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl"
              >
                <Image
                  src={img.src}
                  alt="Memory"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end p-6 sm:p-8">
                  <p className="serif-text text-white text-xl sm:text-2xl italic transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {img.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Letter Button Section */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-6">
          <h2 className="serif-text text-3xl sm:text-4xl md:text-5xl text-rose-700 mb-10">
            One more thing...
          </h2>
          <Button
            onClick={() => setShowLetter(true)}
            className="bg-white text-rose-600 border border-rose-200 px-8 sm:px-10 py-4 sm:py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-500 text-sm sm:text-base"
          >
            SEE THE LETTER 💌
          </Button>
        </section>
      </div>

      {/* Letter Popup */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 sm:px-6"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
                transition: { type: "spring", damping: 20, stiffness: 100 },
              }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              className="relative max-w-3xl w-full bg-white/90 backdrop-blur-2xl p-8 sm:p-12 md:p-20 rounded-[30px] sm:rounded-[60px] shadow-2xl border border-white/60 text-center max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setShowLetter(false)}
                className="absolute top-4 right-6 sm:top-6 sm:right-8 text-rose-500 text-xl sm:text-2xl hover:scale-125 transition"
              >
                ✕
              </button>

              <span className="text-4xl sm:text-6xl block mb-6 sm:mb-8">
                💌
              </span>

              <h2 className="serif-text text-3xl sm:text-4xl md:text-5xl text-rose-800 mb-8 sm:mb-12">
                My Dearest...
              </h2>

              <div className="serif-text italic text-lg sm:text-xl md:text-2xl text-rose-700/80 leading-relaxed space-y-6 sm:space-y-8">
                <p>
                  On this special day, I just want you to know how deeply you
                  are appreciated and cherished.
                </p>
                <p>
                  You bring light into my world in ways I never knew were
                  possible.
                </p>
                <p>
                  Your smile warms my heart, your laughter is my favorite sound,
                  and every moment with you feels like the most beautiful gift.
                </p>
                <p className="fancy-title text-3xl sm:text-4xl md:text-5xl text-rose-600 pt-6 sm:pt-8">
                  With all my love, forever.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
