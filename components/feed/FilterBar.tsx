import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Home,
  Shirt,
  Sofa,
  Sparkles,
  Palette,
  TreePine,
  Grid3x3,
} from "lucide-react";

const categories = [
  { value: "all", label: "All", icon: Grid3x3 },
  { value: "home_decor", label: "Home Decor", icon: Home },
  { value: "fashion", label: "Fashion", icon: Shirt },
  { value: "furniture", label: "Furniture", icon: Sofa },
  { value: "lifestyle", label: "Lifestyle", icon: Sparkles },
  { value: "art", label: "Art", icon: Palette },
  { value: "outdoor", label: "Outdoor", icon: TreePine },
];

interface FilterBarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function FilterBar({ selectedCategory, onSelectCategory }: FilterBarProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-sm border border-brand-light/30 p-1.5 sm:p-2">
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-hide pb-0.5 -mb-0.5">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = selectedCategory === category.value;

          return (
            <Button
              key={category.value}
              variant={isActive ? "default" : "ghost"}
              size="sm"
              onClick={() => onSelectCategory(category.value)}
              className={cn(
                "rounded-lg sm:rounded-xl whitespace-nowrap transition-all relative overflow-hidden",
                "min-h-[36px] sm:min-h-[40px] px-2.5 sm:px-3 text-xs sm:text-sm",
                "touch-manipulation flex-shrink-0",
                isActive
                  ? "gradient-primary text-white shadow-md hover:shadow-lg"
                  : "text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 gradient-primary"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative flex items-center gap-1.5 sm:gap-2">
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline sm:inline">{category.label}</span>
                {/* Show only icon on very small screens for some categories */}
                <span className="xs:hidden sm:hidden">
                  {category.value === "all" ? "All" : ""}
                </span>
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
