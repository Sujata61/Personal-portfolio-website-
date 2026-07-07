import {
  FilePenLine,
  LayoutTemplate,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";

const icons = {
  sparkles: Sparkles,
  workflow: Workflow,
  pen: FilePenLine,
  trending: TrendingUp,
  target: Target,
  layout: LayoutTemplate,
};

export function ServiceIcon({ name }: { name: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Sparkles;
  return <Icon className="h-5 w-5" />;
}
