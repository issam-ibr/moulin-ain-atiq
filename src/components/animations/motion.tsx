"use client";
import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface AnimatedProps extends MotionProps {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}

export function FadeIn({ children, className, delay = 0, ...props }: AnimatedProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideUp({ children, className, delay = 0, ...props }: AnimatedProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideLeft({ children, className, delay = 0, ...props }: AnimatedProps) {
  return (
    <motion.div
      initial={{ opacity: 1, x: 0 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideRight({ children, className, delay = 0, ...props }: AnimatedProps) {
  return (
    <motion.div
      initial={{ opacity: 1, x: 0 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, className, delay = 0, ...props }: AnimatedProps) {
  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
  ...props
}: AnimatedProps & { staggerDelay?: number }) {
  return (
    <motion.div
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...props }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function HoverCard({ children, className, ...props }: AnimatedProps) {
  return (
    <motion.div
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
