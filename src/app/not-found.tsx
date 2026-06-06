"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { ease, scaleIn } from "@/lib/motion";

export default function NotFound() {
  return (
    <PageContainer
      narrow
      className="flex min-h-[60vh] flex-col items-center justify-center text-center"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        className="flex flex-col items-center"
      >
        <motion.div
          variants={scaleIn}
          transition={{ duration: 0.5, ease }}
          className="relative"
        >
          <motion.p
            className="font-display text-7xl font-semibold gradient-text sm:text-8xl"
            animate={{ rotateY: [0, 8, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            404
          </motion.p>
          <motion.div
            className="absolute -inset-8 -z-10 rounded-full bg-near-green/10 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>
        <motion.h1
          variants={scaleIn}
          className="mt-6 font-display text-2xl font-semibold"
        >
          Page not found
        </motion.h1>
        <motion.p
          variants={scaleIn}
          className="mt-2 max-w-sm text-muted-foreground"
        >
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </motion.p>
        <motion.div
          variants={scaleIn}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button asChild variant="outline">
              <Link href="/community">Community</Link>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </PageContainer>
  );
}
