import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { X } from 'lucide-react-native';

interface Filter {
  id: string;
  label: string;
}

const filters: Filter[] = [
  { id: 'beachfront', label: 'Beachfront' },
  { id: 'pet-friendly', label: 'Pet-friendly' },
  { id: 'entire-home', label: 'Entire home' },
  { id: 'pool', label: 'Pool' },
  { id: 'wifi', label: 'WiFi' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'free-parking', label: 'Free parking' },
  { id: 'instant-book', label: 'Instant book' },
];

interface FilterChipsProps {
  onFiltersChange: (activeFilters: string[]) => void;
}

export default function FilterChips({ onFiltersChange }: FilterChipsProps) {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filterId: string) => {
    let newFilters: string[];
    if (activeFilters.includes(filterId)) {
      newFilters = activeFilters.filter((f) => f !== filterId);
    } else {
      newFilters = [...activeFilters, filterId];
    }
    setActiveFilters(newFilters);
    onFiltersChange(newFilters);
  };

  return (
    <View className="py-3 border-b border-gray-100">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24 }}
      >
        {filters.map((filter) => {
          const isActive = activeFilters.includes(filter.id);
          
          return (
            <TouchableOpacity
              key={filter.id}
              onPress={() => toggleFilter(filter.id)}
              activeOpacity={0.7}
              className={`px-5 py-2.5 rounded-full mr-2 flex-row items-center ${
                isActive
                  ? 'bg-charcoal'
                  : 'bg-white border border-gray-300'
              }`}
              style={{
                shadowColor: isActive ? '#000' : 'transparent',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isActive ? 0.1 : 0,
                shadowRadius: 4,
                elevation: isActive ? 2 : 0,
              }}
            >
              <Text
                className={`text-sm font-medium ${
                  isActive ? 'text-white' : 'text-charcoal'
                }`}
              >
                {filter.label}
              </Text>
              {isActive && (
                <View className="ml-2">
                  <X size={14} color="#ffffff" strokeWidth={3} />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
