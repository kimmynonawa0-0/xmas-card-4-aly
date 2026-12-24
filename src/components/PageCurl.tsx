import { motion, useTransform, type MotionValue } from 'motion/react';

type PageCurlProps = {
  progress: MotionValue<number>;
};

export function PageCurl({ progress }: PageCurlProps) {
  const pathLength = useTransform(progress, [0, 1], [0, 1]);
  const opacity = useTransform(progress, [0, 0.2, 0.8, 1], [0, 0.35, 0.5, 0]);

  return (
    <svg
      className="page-curl"
      viewBox="0 0 120 240"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M8 28 C34 76, 34 164, 8 212"
        fill="none"
        stroke="rgba(36, 31, 24, 0.22)"
        strokeWidth="6"
        strokeLinecap="round"
        style={{ pathLength, opacity }}
      />
      <motion.path
        d="M14 34 C38 82, 38 158, 14 206"
        fill="none"
        stroke="rgba(255, 255, 255, 0.35)"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ pathLength, opacity }}
      />
    </svg>
  );
}
