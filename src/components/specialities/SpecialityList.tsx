import { motion } from 'framer-motion';
import { SpecialityCard } from './SpecialityCard';
import type { Speciality } from '@/types';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

export function SpecialityList({ items }: { items: Speciality[] }) {
  return (
    <motion.ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" variants={container} initial="hidden" animate="show">
      {items.map((s) => (
        <motion.li key={s.id} variants={item}>
          <SpecialityCard s={s} />
        </motion.li>
      ))}
    </motion.ul>
  );
}
