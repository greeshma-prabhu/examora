# Examora - React Native App

A modern React Native app built with Expo featuring bottom tab navigation with 5 tabs (Home, Jobs, AI, Community, Profile). The app uses a professional color scheme with dark blue, accent blue, and gold accents.

## Project Structure

```
examora/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Home tab screen
│   │   ├── jobs.tsx           # Jobs tab screen
│   │   ├── ai.tsx             # AI tab screen
│   │   ├── community.tsx       # Community tab screen
│   │   ├── profile.tsx         # Profile tab screen
│   │   └── _layout.tsx         # Tab navigation configuration
│   ├── _layout.tsx             # Root layout with status bar config
│   └── modal.tsx               # Modal example screen
├── constants/
│   └── theme.ts                # Color theme and brand colors
├── components/                 # Reusable UI components
├── hooks/                       # Custom React hooks
├── app.json                    # Expo configuration
└── package.json                # Dependencies and scripts
```

## Features

- **Bottom Tab Navigation**: 5 tabs for easy navigation
  - Home
  - Jobs
  - AI
  - Community
  - Profile

- **Brand Colors**:
  - Primary Dark Blue: `#1A2C5B`
  - Accent Blue: `#4F7FFF`
  - Gold: `#F5A623`

- **Status Bar**: Dark background with white text for professional appearance

- **Cross-Platform**: Works on both iOS and Android devices

- **Development Ready**: TypeScript support, ESLint, and Expo tooling included

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI (optional but recommended)

### Installation

Dependencies are already installed. To reinstall:
```bash
npm install
```

### Run the App

#### On Web (Easiest for Development)
```bash
npm start
```
Then select:
- Press `w` to open in web browser
- Press `a` to open on Android
- Press `i` to open on iOS simulator (macOS only)

#### Available Commands
```bash
npm start          # Start Expo development server
npm run lint       # Check code quality
npm run reset-project  # Reset to clean state
```

## App Overview

### Screens

Each tab displays a simple screen with the tab name as heading:

1. **Home** - Main landing page
2. **Jobs** - Job listings section
3. **AI** - AI features section
4. **Community** - Community features section
5. **Profile** - User profile section

### Color Scheme

The app uses a professional enterprise color scheme:
- **Primary Dark Blue** (`#1A2C5B`): Used for main text and accent elements
- **Accent Blue** (`#4F7FFF`): Used for active tab indicators and interactive elements
- **Gold** (`#F5A623`): Available for highlights and special interactions
- **White Background**: Clean, minimal aesthetic

### Status Bar

- **Style**: Light content (white text/icons)
- **Background**: Dark blue (`#1A2C5B`)
- **Behavior**: Consistent across iOS and Android

## Customization

### Add New Tabs

1. Create a new file in `app/(tabs)/` (e.g., `new-tab.tsx`)
2. Add the component following the existing tab pattern
3. Add the Tabs.Screen entry in `app/(tabs)/_layout.tsx`

### Change Colors

Edit `constants/theme.ts`:
```typescript
const PRIMARY_DARK_BLUE = '#1A2C5B';
const ACCENT_BLUE = '#4F7FFF';
const GOLD = '#F5A623';
```

### Modify Tab Icons

In `app/(tabs)/_layout.tsx`, change the `tabBarIcon` for each Tabs.Screen. Icons come from SF Symbols (iOS) and Material Icons (Android).

## Dependencies

Core packages:
- `expo` - React Native framework
- `expo-router` - File-based routing
- `@react-navigation/native` - Navigation library
- `@react-navigation/bottom-tabs` - Bottom tab navigation
- `react` & `react-native` - Core frameworks
- `typescript` - Type checking

## Development Tips

1. **Hot Reload**: Changes automatically reflect while running
2. **Developer Menu**: Press `m` in terminal or shake device
3. **Inspector**: Loaded by default in dev mode for debugging
4. **Clear Cache**: Run `npm start --clear` if seeing stale code

## Deployment

When ready to deploy:

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Or use Expo Go for testing on device
npm start
# Scan QR code with Expo Go app
```

## Learn More

- [Expo Documentation](https://docs.expo.dev)
- [Expo Router](https://docs.expo.dev/routing/introduction)
- [React Native](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)

## License

MIT
