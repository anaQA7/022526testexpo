import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Search } from 'lucide-react-native';

interface EmptyStateProps {
  onClearFilters: () => void;
}

export default function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-12 py-20">
      <View className="w-20 h-20 rounded-full bg-gray-100 items-center justify-center mb-6">
        <Search size={32} color="#717171" strokeWidth={1.5} />
      </View>
      
      <Text className="text-2xl font-bold text-charcoal mb-3 text-center">
        No results found
      </Text>
      
      <Text className="text-base text-warm-gray text-center mb-8 leading-6">
        Try adjusting your filters or search criteria to find more properties
      </Text>
      
      <TouchableOpacity
        onPress={onClearFilters}
        activeOpacity={0.9}
        className="bg-airbnb-coral px-8 py-3.5 rounded-lg"
        style={{
          shadowColor: '#FF5A5F',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 4,
        }}
      >
        <Text className="text-white font-bold text-base">
          Clear all filters
        </Text>
      </TouchableOpacity>
    </View>
  );
}
