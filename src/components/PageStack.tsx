import { motion, useTransform, type MotionValue } from 'motion/react';

type PageStackProps = {
  progress: MotionValue<number>;
};

export function PageStack({ progress }: PageStackProps) {
  const x1 = useTransform(progress, [0, 1], [0, 5]);
  const x2 = useTransform(progress, [0, 1], [0, 10]);
  const x3 = useTransform(progress, [0, 1], [0, 15]);
  const x4 = useTransform(progress, [0, 1], [0, 20]);

  const opacity = useTransform(progress, [0, 0.15, 1], [0.25, 0.55, 0.8]);
  const scaleX = useTransform(progress, [0, 1], [0.7, 1]);

  return (
    <div className="page-stack" aria-hidden="true">
      <motion.div className="page-stack__strip" style={{ x: x1, opacity, scaleX }} />
      <motion.div className="page-stack__strip" style={{ x: x2, opacity, scaleX }} />
      <motion.div className="page-stack__strip" style={{ x: x3, opacity, scaleX }} />
      <motion.div className="page-stack__strip" style={{ x: x4, opacity, scaleX }} />
    </div>
  );
}
