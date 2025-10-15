
import React from "react";
import { motion } from "framer-motion";

const Card = ({ children }) => {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="rounded-3xl shadow-2xl border border-white/20 bg-white/60 dark:bg-white/10 backdrop-blur-xl p-6 text-slate-900 dark:text-white w-full max-w-sm mx-auto transition-all duration-200"
    >
      {children}
    </motion.div>
  );
};

export default Card;


