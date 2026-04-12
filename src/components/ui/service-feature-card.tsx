import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PlatformLogo {
  name: string;
  icon: React.ReactNode;
}

interface ServiceFeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  platforms: PlatformLogo[];
  className?: string;
}

export function ServiceFeatureCard({ title, description, icon, platforms, className }: ServiceFeatureCardProps) {
  return (
    <div className={cn(
      "relative rounded-2xl border border-white/10 bg-card/80 backdrop-blur-sm p-8 overflow-hidden group hover:border-primary/30 transition-all duration-500",
      className
    )}>
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">{description}</p>

        {/* Platform logos */}
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider">Platforms</p>
          <div className="flex flex-wrap gap-3">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/50 border border-white/5 text-xs text-muted-foreground"
              >
                <span className="text-primary">{platform.icon}</span>
                <span>{platform.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
