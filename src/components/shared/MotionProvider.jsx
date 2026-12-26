'use client';
import { MotionConfig } from 'framer-motion';

// respects the visitor's "reduce motion" setting everywhere
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
