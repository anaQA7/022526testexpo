import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { Map } from 'lucide-react-native';

interface MapToggleFABProps {
  onPress: () => void;
}

export default function MapToggleFAB({ onPress }: MapToggleFABProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      className="absolute bottom-24 left-1/2 -translate-x-1/2"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
      }}
    >
      <View className="bg-charcoal px-6 py-3 rounded-full flex-row items-center">
        <Map size={18} color="#ffffff" strokeWidth={2} />
        <Text className="ml-2 text-white font-semibold text-sm">Map</Text>
      </View>
    </TouchableOpacity>
  );
}
