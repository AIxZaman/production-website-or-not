"use client";

import { motion } from "framer-motion";
import { ABOUT_VALUES } from "@/lib/about";

export default function AboutValues() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">
        {ABOUT_VALUES.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <h3 className="font-display font-semibold">{value.title}</h3>
            <p className="mt-2 text-sm text-muted">{value.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
