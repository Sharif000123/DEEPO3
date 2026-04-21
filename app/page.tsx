"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { StoryRail } from "../components/StoryRail";
import { AnimatedBlob } from "../components/AnimatedBlob";
import InfoCard from "../components/InfoCard";
import { products } from "../lib/products";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const
    }
  }
};

export default function Home() {
  return (
    <div className="page-shell">
      <section className="hero glass">
        <AnimatedBlob className="hero-blob" />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="eyebrow"
          >
            AI-native software partner
          </motion.p>
          <motion.h1
            variants={itemVariants}
          >
            DeepO3 builds intelligent software solutions for firms and
            organizations.
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="lead"
          >
            We combine product thinking, AI systems, and robust engineering to
            turn high-stakes workflows into reliable digital products.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="hero-actions"
          >
            <Link href="/contact" className="btn btn-primary">
              Book a Discovery Call
            </Link>
            <Link href="/case-studies" className="btn btn-ghost">
              View Case Studies
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <motion.section 
        className="case-grid"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        {products.map((product, idx) => (
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.8,
              delay: idx * 0.12,
              ease: [0.22, 1, 0.36, 1]
            }}
            whileHover={{ scale: 1.02 }}
          >
            <InfoCard className="card" accent={product.accent} variation={idx}>
              <p className="chip">{product.category}</p>
              <h2>{product.title}</h2>
              <p>{product.summary}</p>
              <div className="card-actions">
                <Link href={`/products/${product.slug}`} className="btn btn-ghost">
                  Explore Product
                </Link>
              </div>
            </InfoCard>
          </motion.div>
        ))}
      </motion.section>

      <StoryRail />
    </div>
  );
}
