import { Cog, Cpu, GraduationCap, Ruler, ShieldCheck, TrendingUp, Users, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  '09.03.02': Cpu,
  '15.03.01': Cog,
  '15.03.05': Ruler,
  '20.03.01': ShieldCheck,
  '38.03.02': Users,
  '38.03.01': TrendingUp,
};

export const iconFor = (code: string): LucideIcon => ICONS[code] ?? GraduationCap;
