# Airbnb Mobile Experience - Property Discovery & Booking

A mobile-first property rental platform reimagining travel accommodation discovery through immersive visuals and intuitive search.

## Features

### Core Components

- **Hero Search Bar**: Floating search module with destination input, date picker, and guest counter
- **Property Card Grid**: Staggered grid of property cards with large imagery and key information
- **Filter Chips**: Horizontal scrollable row of pill-shaped filter options
- **Category Carousel**: Icon-based category selector with smooth animations
- **Property Detail Modal**: Full-screen modal with image carousel, host profile, amenities, and booking CTA
- **Search Modal**: Comprehensive search interface with destination autocomplete and guest selection

### Key Interactions

- **Search Experience**: Full-screen search modal with popular destinations
- **Wishlist Toggle**: Heart icon animation with haptic feedback
- **Filter Application**: Smooth transitions when applying filters
- **Property Deep Dive**: Modal slide-up transition with detailed property information
- **Infinite Scroll**: Seamless property loading with staggered animations
- **Pull to Refresh**: Refresh property listings

### Design System

#### Colors
- Primary: `#FF5A5F` (Airbnb coral)
- Accent: `#00A699` (teal)
- Background: `#FDFCFB` (warm cream)
- Text Primary: `#222222` (charcoal)
- Text Secondary: `#717171` (warm gray)

#### Typography
- Display/Headings: Fraunces (serif)
- Body/UI: Plus Jakarta Sans
- Data/Pricing: Space Grotesk

#### Motion
- Entrance animations with staggered delays
- Tactile feedback with scale transforms
- Modal transitions with parallax effects
- Filter application with cross-fade transitions

## Tech Stack

- **Framework**: Expo (React Native)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Animations**: React Native Reanimated
- **Icons**: Lucide React Native
- **Images**: Expo Image
- **Haptics**: Expo Haptics
- **Blur Effects**: Expo Blur

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm start

# Run on specific platform
npm run ios
npm run android
npm run web
```

## Project Structure

```
app/
  index.tsx                 # Main home screen
components/
  CategoryCarousel.tsx      # Category selection component
  EmptyState.tsx           # Empty state when no results
  FilterChips.tsx          # Filter chips component
  MapToggleFAB.tsx         # Map toggle floating action button
  PropertyCard.tsx         # Individual property card
  PropertyDetailModal.tsx  # Property detail modal
  SearchBar.tsx            # Hero search bar
  SearchModal.tsx          # Full-screen search modal
data/
  mockProperties.ts        # Mock property data
```

## Component Architecture

The application follows a modular component-based architecture:

- Each major UI section is a separate, reusable component
- Components are self-contained with their own state management
- Props are properly typed with TypeScript interfaces
- Animations are implemented with react-native-reanimated for smooth performance

## Key Features Implementation

### Property Discovery
- Browse curated properties with rich imagery
- Filter by category (Cabins, Beachfront, Castles, etc.)
- Apply multiple filters (Pet-friendly, Pool, WiFi, etc.)
- Smooth animations when filters change

### Search Functionality
- Full-screen search experience
- Popular destination suggestions
- Guest counter with increment/decrement
- Flexible date selection

### Property Details
- Image carousel
- Host information with Superhost badge
- Comprehensive amenities list
- Sticky bottom bar with pricing and reserve button

### User Experience
- Pull-to-refresh for fresh listings
- Wishlist functionality with haptic feedback
- Smooth modal transitions
- Responsive touch interactions
- Loading states and transitions

## Future Enhancements

- Map view integration
- Calendar date picker
- Booking flow implementation
- User authentication
- Real-time availability
- Payment integration
- Review system
- Host messaging

## License

MIT
