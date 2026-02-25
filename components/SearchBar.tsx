import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Search, Calendar, Users } from 'lucide-react-native';
import { BlurView } from 'expo-blur';

interface SearchBarProps {
  onPress: () => void;
}

export default function SearchBar({ onPress }: SearchBarProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.96}
      className="mx-6 mt-4 mb-2"
    >
      <BlurView
        intensity={90}
        tint="light"
        className="rounded-card overflow-hidden"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 4,
        }}
      >
        <View className="bg-white/90 px-5 py-4">
          <View className="flex-row items-center mb-3">
            <Search size={20} color="#222222" strokeWidth={2.5} />
            <Text className="ml-3 text-base font-semibold text-charcoal">
              Where to?
            </Text>
          </View>
          
          <View className="flex-row items-center space-x-4">
            <View className="flex-row items-center flex-1">
              <Calendar size={16} color="#717171" />
              <Text className="ml-2 text-sm text-warm-gray">Any week</Text>
            </View>
            
            <View className="w-px h-4 bg-gray-300" />
            
            <View className="flex-row items-center flex-1">
              <Users size={16} color="#717171" />
              <Text className="ml-2 text-sm text-warm-gray">Add guests</Text>
            </View>
          </View>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
}
