import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Image } from 'expo-image';
import { Heart, Star } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48 - 16) / 2; // Account for padding and gap

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    location: string;
    imageUrl: string;
    rating: number;
    reviewCount: number;
    pricePerNight: number;
    distance?: string;
  };
  onPress: () => void;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function PropertyCard({ property, onPress }: PropertyCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const toggleWishlist = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    heartScale.value = withSequence(
      withSpring(1.2, { damping: 10, stiffness: 400 }),
      withSpring(1, { damping: 10, stiffness: 400 })
    );
    
    setIsWishlisted(!isWishlisted);
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={[cardAnimatedStyle, { width: CARD_WIDTH }]}
      className="mb-6"
    >
      <View
        className="bg-white rounded-card overflow-hidden"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        {/* Image */}
        <View className="relative">
          <Image
            source={{ uri: property.imageUrl }}
            style={{ width: '100%', aspectRatio: 1 }}
            contentFit="cover"
            transition={300}
          />
          
          {/* Wishlist button */}
          <TouchableOpacity
            onPress={toggleWishlist}
            activeOpacity={0.8}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 items-center justify-center"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <Animated.View style={heartAnimatedStyle}>
              <Heart
                size={18}
                color={isWishlisted ? '#FF5A5F' : '#222222'}
                fill={isWishlisted ? '#FF5A5F' : 'transparent'}
                strokeWidth={2}
              />
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View className="p-4">
          {/* Title and Location */}
          <Text
            className="text-base font-semibold text-charcoal mb-1"
            numberOfLines={1}
          >
            {property.title}
          </Text>
          <Text className="text-sm text-warm-gray mb-2" numberOfLines={1}>
            {property.location}
          </Text>

          {/* Rating and Price */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Star size={14} color="#00A699" fill="#00A699" />
              <Text className="ml-1 text-sm font-semibold text-charcoal">
                {property.rating.toFixed(1)}
              </Text>
              <Text className="ml-1 text-sm text-warm-gray">
                ({property.reviewCount})
              </Text>
            </View>
            
            <View>
              <Text className="text-base font-bold text-charcoal">
                ${property.pricePerNight}
                <Text className="text-sm font-normal text-warm-gray"> /night</Text>
              </Text>
            </View>
          </View>

          {property.distance && (
            <Text className="text-xs text-warm-gray mt-2">
              {property.distance}
            </Text>
          )}
        </View>
      </View>
    </AnimatedTouchable>
  );
}
