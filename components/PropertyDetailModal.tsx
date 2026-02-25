import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Modal,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { BlurView } from 'expo-blur';
import {
  X,
  Star,
  Wifi,
  Car,
  Waves,
  UtensilsCrossed,
  Wind,
  Tv,
  User,
  Shield,
} from 'lucide-react-native';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface Property {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  images: string[];
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  amenities: string[];
  description: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
}

interface PropertyDetailModalProps {
  visible: boolean;
  property: Property | null;
  onClose: () => void;
  onReserve: () => void;
}

const amenityIcons: { [key: string]: any } = {
  'WiFi': Wifi,
  'Free parking': Car,
  'Pool': Waves,
  'Kitchen': UtensilsCrossed,
  'Air conditioning': Wind,
  'TV': Tv,
};

export default function PropertyDetailModal({
  visible,
  property,
  onClose,
  onReserve,
}: PropertyDetailModalProps) {
  const scrollViewRef = useRef<ScrollView>(null);

  if (!property) return null;

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent
      onRequestClose={onClose}
    >
      <Animated.View
        entering={FadeIn.duration(200)}
        exiting={FadeOut.duration(200)}
        className="flex-1 bg-black/40"
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={onClose}
          className="flex-1"
        />
        
        <Animated.View
          entering={SlideInDown.springify().damping(25).stiffness(300)}
          exiting={SlideOutDown.springify().damping(25).stiffness(300)}
          className="bg-warm-cream rounded-t-modal overflow-hidden"
          style={{ height: height * 0.9 }}
        >
          {/* Header */}
          <View className="relative">
            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.7}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white items-center justify-center"
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <X size={20} color="#222222" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            bounces={true}
          >
            {/* Image Carousel */}
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              className="mb-4"
            >
              {property.images.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={{ width, height: width * 0.75 }}
                  contentFit="cover"
                />
              ))}
            </ScrollView>

            {/* Content */}
            <View className="px-6 pb-32">
              {/* Title and Rating */}
              <View className="mb-4">
                <Text className="text-2xl font-bold text-charcoal mb-2">
                  {property.title}
                </Text>
                <Text className="text-base text-warm-gray mb-3">
                  {property.location}
                </Text>
                <View className="flex-row items-center">
                  <Star size={16} color="#00A699" fill="#00A699" />
                  <Text className="ml-1 text-base font-semibold text-charcoal">
                    {property.rating.toFixed(1)}
                  </Text>
                  <Text className="ml-1 text-base text-warm-gray">
                    ({property.reviewCount} reviews)
                  </Text>
                </View>
              </View>

              {/* Property Info */}
              <View className="flex-row items-center mb-6 pb-6 border-b border-gray-200">
                <Text className="text-base text-warm-gray">
                  {property.maxGuests} guests · {property.bedrooms} bedrooms ·{' '}
                  {property.bathrooms} bathrooms
                </Text>
              </View>

              {/* Host */}
              <View className="flex-row items-center mb-6 pb-6 border-b border-gray-200">
                <View className="w-14 h-14 rounded-full bg-gray-200 items-center justify-center mr-4">
                  <User size={24} color="#717171" />
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-charcoal">
                    Hosted by {property.host.name}
                  </Text>
                  {property.host.isSuperhost && (
                    <View className="flex-row items-center mt-1">
                      <Shield size={14} color="#00A699" />
                      <Text className="ml-1 text-sm text-airbnb-teal font-medium">
                        Superhost
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Description */}
              <View className="mb-6 pb-6 border-b border-gray-200">
                <Text className="text-base text-charcoal leading-6">
                  {property.description}
                </Text>
              </View>

              {/* Amenities */}
              <View className="mb-6">
                <Text className="text-xl font-bold text-charcoal mb-4">
                  What this place offers
                </Text>
                <View className="space-y-4">
                  {property.amenities.map((amenity, index) => {
                    const Icon = amenityIcons[amenity] || Wifi;
                    return (
                      <View key={index} className="flex-row items-center py-3">
                        <Icon size={24} color="#222222" strokeWidth={1.5} />
                        <Text className="ml-4 text-base text-charcoal">
                          {amenity}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Sticky Bottom Bar */}
          <View className="absolute bottom-0 left-0 right-0">
            <BlurView intensity={90} tint="light">
              <View className="bg-white/95 px-6 py-4 flex-row items-center justify-between border-t border-gray-200">
                <View>
                  <Text className="text-xl font-bold text-charcoal">
                    ${property.pricePerNight}
                    <Text className="text-base font-normal text-warm-gray">
                      {' '}
                      /night
                    </Text>
                  </Text>
                </View>
                
                <TouchableOpacity
                  onPress={onReserve}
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
                    Reserve
                  </Text>
                </TouchableOpacity>
              </View>
            </BlurView>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
