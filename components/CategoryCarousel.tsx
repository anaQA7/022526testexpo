import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Home, Tent, TreePalm, Castle, Ship, Mountain, Flame, Star } from 'lucide-react-native';

interface Category {
  id: string;
  name: string;
  icon: any;
}

const categories: Category[] = [
  { id: 'all', name: 'All', icon: Home },
  { id: 'cabins', name: 'Cabins', icon: Tent },
  { id: 'beachfront', name: 'Beachfront', icon: TreePalm },
  { id: 'castles', name: 'Castles', icon: Castle },
  { id: 'boats', name: 'Boats', icon: Ship },
  { id: 'mountains', name: 'Mountains', icon: Mountain },
  { id: 'trending', name: 'Trending', icon: Flame },
  { id: 'unique', name: 'Unique', icon: Star },
];

interface CategoryCarouselProps {
  onCategorySelect: (categoryId: string) => void;
}

export default function CategoryCarousel({ onCategorySelect }: CategoryCarouselProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleSelect = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategorySelect(categoryId);
  };

  return (
    <View className="border-b border-gray-200">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24 }}
        className="py-3"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;
          
          return (
            <TouchableOpacity
              key={category.id}
              onPress={() => handleSelect(category.id)}
              activeOpacity={0.7}
              className="items-center mr-8"
            >
              <View
                className={`w-12 h-12 rounded-full items-center justify-center mb-2 ${
                  isActive ? 'bg-airbnb-coral/10' : 'bg-transparent'
                }`}
              >
                <Icon
                  size={24}
                  color={isActive ? '#FF5A5F' : '#717171'}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </View>
              <Text
                className={`text-xs ${
                  isActive ? 'text-charcoal font-semibold' : 'text-warm-gray'
                }`}
              >
                {category.name}
              </Text>
              {isActive && (
                <View className="absolute -bottom-3 w-full h-0.5 bg-airbnb-coral" />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
