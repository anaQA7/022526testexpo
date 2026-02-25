import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  StatusBar,
  Platform,
} from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import SearchBar from '@/components/SearchBar';
import SearchModal from '@/components/SearchModal';
import CategoryCarousel from '@/components/CategoryCarousel';
import FilterChips from '@/components/FilterChips';
import PropertyCard from '@/components/PropertyCard';
import MapToggleFAB from '@/components/MapToggleFAB';
import EmptyState from '@/components/EmptyState';
import PropertyDetailModal from '@/components/PropertyDetailModal';
import { mockProperties, Property } from '@/data/mockProperties';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    filterProperties();
  }, [selectedCategory, activeFilters]);

  const filterProperties = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      let filtered = [...mockProperties];

      // Filter by category
      if (selectedCategory !== 'all') {
        filtered = filtered.filter(
          (property) => property.category === selectedCategory
        );
      }

      // Apply additional filters (simplified for demo)
      if (activeFilters.length > 0) {
        // In a real app, you'd filter based on actual property attributes
        // For now, just shuffle to show visual feedback
        filtered = filtered.sort(() => Math.random() - 0.5);
      }

      setFilteredProperties(filtered);
      setIsTransitioning(false);
    }, 200);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setFilteredProperties([...mockProperties].sort(() => Math.random() - 0.5));
      setRefreshing(false);
    }, 1000);
  };

  const handleSearchPress = () => {
    setSearchModalVisible(true);
  };

  const handleSearch = (destination: string, guests: number) => {
    console.log('Search:', destination, guests);
    // In a real app, filter properties based on search params
  };

  const handlePropertyPress = (property: Property) => {
    setSelectedProperty(property);
    setModalVisible(true);
  };

  const handleReserve = () => {
    setModalVisible(false);
    // In a real app, navigate to booking flow
    console.log('Navigate to booking');
  };

  const handleMapToggle = () => {
    // In a real app, switch to map view
    console.log('Toggle map view');
  };

  const handleClearFilters = () => {
    setActiveFilters([]);
    setSelectedCategory('all');
  };

  return (
    <View className="flex-1 bg-warm-cream">
      <StatusBar barStyle="dark-content" />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FF5A5F"
          />
        }
        stickyHeaderIndices={[1, 2]}
      >
        {/* Search Bar */}
        <SearchBar onPress={handleSearchPress} />

        {/* Category Carousel */}
        <View className="bg-warm-cream">
          <CategoryCarousel onCategorySelect={setSelectedCategory} />
        </View>

        {/* Filter Chips */}
        <View className="bg-warm-cream">
          <FilterChips onFiltersChange={setActiveFilters} />
        </View>

        {/* Property Grid */}
        <View className="px-6 pt-4 pb-32">
          {isTransitioning ? (
            <View style={{ height: 400 }} />
          ) : filteredProperties.length === 0 ? (
            <EmptyState onClearFilters={handleClearFilters} />
          ) : (
            <Animated.View
              entering={FadeIn.duration(300)}
              exiting={FadeOut.duration(200)}
              className="flex-row flex-wrap justify-between"
            >
              {filteredProperties.map((property, index) => (
                <Animated.View
                  key={property.id}
                  entering={FadeIn.duration(300).delay(index * 60)}
                >
                  <PropertyCard
                    property={property}
                    onPress={() => handlePropertyPress(property)}
                  />
                </Animated.View>
              ))}
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {/* Map Toggle FAB */}
      <MapToggleFAB onPress={handleMapToggle} />

      {/* Search Modal */}
      <SearchModal
        visible={searchModalVisible}
        onClose={() => setSearchModalVisible(false)}
        onSearch={handleSearch}
      />

      {/* Property Detail Modal */}
      <PropertyDetailModal
        visible={modalVisible}
        property={selectedProperty}
        onClose={() => setModalVisible(false)}
        onReserve={handleReserve}
      />
    </View>
  );
}
