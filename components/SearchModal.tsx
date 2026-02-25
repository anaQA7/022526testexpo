import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';
import { X, MapPin, Calendar as CalendarIcon, Users, Plus, Minus } from 'lucide-react-native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';

const { height } = Dimensions.get('window');

interface SearchModalProps {
  visible: boolean;
  onClose: () => void;
  onSearch: (destination: string, guests: number) => void;
}

const popularDestinations = [
  'Malibu, California',
  'Aspen, Colorado',
  'Miami, Florida',
  'Lake Tahoe, Nevada',
  'Brooklyn, New York',
  'Santa Fe, New Mexico',
];

export default function SearchModal({ visible, onClose, onSearch }: SearchModalProps) {
  const [destination, setDestination] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    onSearch(destination, guests);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={false}
      onRequestClose={onClose}
    >
      <Animated.View
        entering={FadeIn.duration(200)}
        className="flex-1 bg-warm-cream"
      >
        {/* Header */}
        <View className="pt-14 pb-4 px-6 border-b border-gray-200 bg-white">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.7}
              className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
            >
              <X size={20} color="#222222" strokeWidth={2.5} />
            </TouchableOpacity>
            <Text className="text-lg font-bold text-charcoal">Search</Text>
            <View className="w-10" />
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          {/* Destination Section */}
          <Animated.View
            entering={SlideInUp.duration(300).delay(100)}
            className="bg-white mx-6 mt-6 rounded-card p-5"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View className="flex-row items-center mb-4">
              <MapPin size={20} color="#FF5A5F" strokeWidth={2.5} />
              <Text className="ml-2 text-base font-bold text-charcoal">
                Where to?
              </Text>
            </View>
            
            <TextInput
              value={destination}
              onChangeText={setDestination}
              placeholder="Search destinations"
              placeholderTextColor="#717171"
              className="text-base text-charcoal py-3 px-4 bg-gray-50 rounded-lg"
            />

            {/* Popular Destinations */}
            <View className="mt-4">
              <Text className="text-sm font-semibold text-warm-gray mb-3">
                Popular destinations
              </Text>
              {popularDestinations.map((dest, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setDestination(dest)}
                  activeOpacity={0.7}
                  className="py-3 border-b border-gray-100"
                >
                  <Text className="text-base text-charcoal">{dest}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Date Section */}
          <Animated.View
            entering={SlideInUp.duration(300).delay(200)}
            className="bg-white mx-6 mt-4 rounded-card p-5"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View className="flex-row items-center mb-4">
              <CalendarIcon size={20} color="#FF5A5F" strokeWidth={2.5} />
              <Text className="ml-2 text-base font-bold text-charcoal">
                When
              </Text>
            </View>
            
            <View className="flex-row items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
              <Text className="text-base text-warm-gray">Any week</Text>
              <Text className="text-sm text-airbnb-coral font-semibold">
                Flexible
              </Text>
            </View>

            <Text className="text-xs text-warm-gray mt-3 px-4">
              Tap to select specific dates
            </Text>
          </Animated.View>

          {/* Guests Section */}
          <Animated.View
            entering={SlideInUp.duration(300).delay(300)}
            className="bg-white mx-6 mt-4 mb-32 rounded-card p-5"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View className="flex-row items-center mb-4">
              <Users size={20} color="#FF5A5F" strokeWidth={2.5} />
              <Text className="ml-2 text-base font-bold text-charcoal">
                Who
              </Text>
            </View>
            
            <View className="flex-row items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
              <View className="flex-1">
                <Text className="text-base font-semibold text-charcoal">Guests</Text>
                <Text className="text-sm text-warm-gray mt-1">
                  {guests} {guests === 1 ? 'guest' : 'guests'}
                </Text>
              </View>

              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() => setGuests(Math.max(1, guests - 1))}
                  activeOpacity={0.7}
                  disabled={guests <= 1}
                  className={`w-10 h-10 rounded-full items-center justify-center border-2 ${
                    guests <= 1 ? 'border-gray-200' : 'border-charcoal'
                  }`}
                >
                  <Minus
                    size={16}
                    color={guests <= 1 ? '#D1D5DB' : '#222222'}
                    strokeWidth={2.5}
                  />
                </TouchableOpacity>

                <Text className="mx-4 text-lg font-bold text-charcoal w-8 text-center">
                  {guests}
                </Text>

                <TouchableOpacity
                  onPress={() => setGuests(guests + 1)}
                  activeOpacity={0.7}
                  className="w-10 h-10 rounded-full bg-charcoal items-center justify-center"
                >
                  <Plus size={16} color="#ffffff" strokeWidth={2.5} />
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Bottom Search Button */}
        <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
          <TouchableOpacity
            onPress={handleSearch}
            activeOpacity={0.9}
            className="bg-airbnb-coral py-4 rounded-xl items-center"
            style={{
              shadowColor: '#FF5A5F',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Text className="text-white font-bold text-base">
              Search
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  );
}
