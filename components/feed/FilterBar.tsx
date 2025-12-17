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
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-2">
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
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
                "rounded-xl whitespace-nowrap transition-all relative overflow-hidden",
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <Icon className="w-4 h-4" />
                {category.label}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
