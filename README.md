# HeartAnswer

A Vietnamese-language tarot reading + self-improvement mobile app built with Expo SDK 54, React Native 0.81, React 19.1, and TypeScript 5.9.

## Features

- **Tarot Reading** — Ask a question, draw cards (1/3/5/10), and receive AI-generated interpretations in Vietnamese.
- **Tarot History** — Browse past readings with expandable card details and interpretations.
- **Action Journal** — Monthly calendar view tracking completed daily challenges and reflections.
- **Challenges** — Start 3/7/21/28-day self-improvement challenges with daily tasks, notes, and photo journaling.
- **Streak Tracking** — Track your current and longest streaks of completed daily entries.
- **Notifications** — Daily reminders to check in and complete your tasks.
- **Dark/Light Mode** — Pure black and pure white themes, toggle in Profile settings.
- **Haptics & Sound** — Card shuffle feedback, celebration effects, and water droplet flip sounds.

## Setup

```bash
cd HeartAnswer
npm install
npm start
```

Scan the QR code with **Expo Go** (iOS/Android) to run on a physical device, or press `w` for web.

## Project Structure

```
HeartAnswer/
├── App.tsx                          # Root component (theme provider, notifications)
├── src/
│   ├── components/                  # Reusable UI components
│   │   ├── ChatBubble.tsx           # Chat message bubble
│   │   ├── ChatCardsBubble.tsx      # Card flip animation display
│   │   ├── ChatBottomBar.tsx        # Input bar + card count selector
│   │   ├── ChatTypingIndicator.tsx  # Typing dots animation
│   │   ├── ChallengeCard.tsx        # Challenge progress card
│   │   ├── ProgressBar.tsx          # Progress bar indicator
│   │   ├── StreakBadge.tsx          # Streak count badge
│   │   ├── Fireworks.tsx            # Celebration particles
│   │   └── DevPanel.tsx             # Developer tools panel
│   ├── data/
│   │   ├── tarotCards.ts            # 78-card Rider-Waite deck (VN)
│   │   ├── challengeTemplates.ts    # Predefined challenge templates
│   │   └── dailyTaskPool.ts         # Daily task pool by category
│   ├── hooks/
│   │   ├── useAudio.ts              # Audio playback hook
│   │   └── useHaptics.ts            # Haptic feedback hook
│   ├── navigation/
│   │   ├── RootNavigator.tsx        # Tab + stack navigation
│   │   └── TabIcon.tsx              # Tab bar icon component
│   ├── screens/
│   │   ├── ChatScreen.tsx           # Main tarot chat
│   │   ├── JournalScreen.tsx        # Tarot history + action calendar
│   │   ├── ChallengeScreen.tsx      # Browse/start challenges
│   │   ├── DayEntryScreen.tsx       # Complete a day's task
│   │   ├── CompletedDaysScreen.tsx  # 7-day reflection log
│   │   └── ProfileScreen.tsx        # Stats, settings, theme toggle
│   ├── services/
│   │   ├── storage.ts              # AsyncStorage CRUD
│   │   ├── tarotService.ts         # Card drawing & interpretation
│   │   ├── challengeService.ts     # Challenge progress logic
│   │   ├── taskService.ts          # Daily task assignment
│   │   ├── streakService.ts        # Streak calculation
│   │   └── notificationService.ts  # Daily reminder scheduling
│   ├── theme/
│   │   ├── colors.ts               # Dark + light color palettes
│   │   ├── typography.ts           # Preset text styles
│   │   ├── ThemeContext.tsx         # Theme provider + useTheme hook
│   │   └── index.ts
│   └── types/
│       ├── tarot.ts                 # Card & reading types
│       ├── challenge.ts             # Challenge & entry types
│       ├── user.ts                  # Stats & settings types
│       └── index.ts
├── assets/
│   └── audio/
│       ├── flip.wav                 # Water droplet card flip sound
│       └── celebrate.wav            # Celebration chime
└── generate-audio.js                # WAV audio generator
```

## Tech Stack

- **Expo SDK 54** — Cross-platform React Native framework
- **React Native 0.81** + **React 19.1**
- **TypeScript 5.9**
- **@react-navigation** — Bottom tabs + native stack
- **expo-notifications** — Daily reminder push notifications
- **expo-haptics** — Vibration feedback
- **expo-audio** — Sound effects
- **expo-image-picker** — Camera & gallery integration
- **AsyncStorage** — Local data persistence

## License

MIT
