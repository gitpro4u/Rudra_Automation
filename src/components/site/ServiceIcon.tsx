import { Activity, Cpu, Factory, Gauge, Leaf, Wifi, Wrench, CircleDot } from "lucide-react";
import type { ServiceIcon as IconName } from "@/lib/site";

const MAP = { wrench: Wrench, factory: Factory, cpu: Cpu, gauge: Gauge, valve: CircleDot, leaf: Leaf, wifi: Wifi, chart: Activity };

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
