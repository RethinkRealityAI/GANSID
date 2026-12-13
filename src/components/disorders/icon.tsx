import {
  Activity, Baby, Bandage, BatteryLow, Bone, Brain, Brush, Building2, CircleDot, ClipboardList, Clock, Dna,
  Droplet, Droplets, Eye, FlaskConical, Footprints, Gauge, Globe, GraduationCap, Hand, Heart, HeartHandshake,
  HeartPulse, Home, Hospital, Layers, Magnet, Megaphone, Microscope, Moon, Pill, Repeat, Ribbon, Scale, Scissors,
  Search, ShieldAlert, ShieldPlus, Sprout, Stethoscope, Sun, Syringe, TestTube, Thermometer, Timer, TrendingDown,
  UserRound, Users, Venus, Waves, Wind, Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/content/disorder-explainers';

const MAP: Record<IconName, LucideIcon> = {
  Activity, Baby, Bandage, BatteryLow, Bone, Brain, Brush, Building2, CircleDot, ClipboardList, Clock, Dna,
  Droplet, Droplets, Eye, FlaskConical, Footprints, Gauge, Globe, GraduationCap, Hand, Heart, HeartHandshake,
  HeartPulse, Home, Hospital, Layers, Magnet, Megaphone, Microscope, Moon, Pill, Repeat, Ribbon, Scale, Scissors,
  Search, ShieldAlert, ShieldPlus, Sprout, Stethoscope, Sun, Syringe, TestTube, Thermometer, Timer, TrendingDown,
  UserRound, Users, Venus, Waves, Wind, Zap,
};

export function Icon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  const C = MAP[name];
  return <C aria-hidden="true" strokeWidth={1.75} className={className} />;
}
