# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HeartAnswer is a Vietnamese-language tarot reading + self-improvement mobile app built with Expo SDK 54, React Native 0.81, React 19.1, and TypeScript 5.9. The Expo project lives in the `HeartAnswer/` subdirectory.

## Commands

All commands run from the `HeartAnswer/` directory:

```bash
npm start              # Start Expo dev server (Metro on :8081)
npm run android        # Start with Android
npm run ios            # Start with iOS (macOS only)
npm run web            # Start with web
npx tsc --noEmit       # TypeScript type-check
```

To connect a physical device: install **Expo Go**, ensure same WiFi, scan QR code or open `exp://<lan-ip>:8081`.

## Architecture

**Entry point**: `index.ts` → `registerRootComponent(App)`. `App.tsx` initializes settings (haptics/sound toggles) then renders `<RootNavigator />`.

**Navigation**: `@react-navigation` with bottom tabs (`Tab.Navigator`) + a native stack for the Challenges flow.
- `RootNavigator.tsx` defines 4 tabs: Chat, Nhật Ký (Journal), Thử Thách (Challenges), Hồ Sơ (Profile)
- Challenge tab has its own `ChallengeStack` (native stack): ChallengeList → DayEntry → CompletedDays

### Screens & Components

| Screen | Purpose |
|---|---|
| `ChatScreen` | Main tarot chat — user asks question, draws cards, gets AI interpretation |
| `JournalScreen` | Two tabs: Lịch Tarot (reading history with expandable detail) + Lịch Hành Động (monthly calendar of completed challenges) |
| `ChallengeScreen` | Browse/start challenge templates, view active & completed challenges |
| `DayEntryScreen` | Complete a day's task — write notes, attach photo → fireworks on complete |
| `ProfileScreen` | User stats, streak display, settings toggles |
| `CompletedDaysScreen` | 7-day reflection log for a completed challenge |

Key components: `ChatBubble`, `ChatCardsBubble` (card flip animation), `ChatBottomBar` (input + card count selector), `Fireworks` (celebration particles), `ChallengeCard`, `ProgressBar`, `StreakBadge`, `ChatTypingIndicator`, `DevPanel`.

### Data Model

**Types** ([src/types/](src/types/)):
- `TarotReading` — question, drawn cards (with isReversed), spread type, interpretation, timestamp
- `ChatMessage` — role-based (user/ai/system), optionally carries a `reading`
- `Challenge` — templateId, duration (3/7/21/28 days), category, completedDayNumbers, start/completion dates
- `DayEntry` — per-day challenge log with reflection, photo, completion flag
- `UserStats` / `UserSettings` — stored in AsyncStorage

### Services (`src/services/`)

- **`storage.ts`** — AsyncStorage CRUD for readings, challenges, day entries, stats, settings. Uses `@heartanswer/*` key namespace.
- **`tarotService.ts`** — Card drawing logic (`drawCards(count, spread)`), interpretation generation (`createReading(question, cards)`)
- **`challengeService.ts`** — `createChallenge()`, `getCurrentDay()`, `updateChallengeProgress()` — marks days complete, detects full completion
- **`taskService.ts`** — Assigns daily tasks from a pool based on challenge category (gratitude/positivity/luck)
- **`streakService.ts`** — `calculateStreak(entries)` — returns current & longest streak from completed day entries
- **`devService.ts`** — Dev panel helpers (clear data, seed test data)

### Hooks

- **`useHaptics`** — wraps `expo-haptics` with semantic names: `cardShuffle()`, `cardReveal()`, `readingResult()`, `taskComplete()`, `challengeComplete()`
- **`useAudio`** — wraps `expo-audio` (`createAudioPlayer`): `playFlip()` (card flip sound), `playCelebrate()` (fireworks chime). Audio assets in `assets/audio/` (flip.wav, celebrate.wav). Both hooks have a global enable/disable toggle set from settings.

### Data (`src/data/`)

- `tarotCards.ts` — 78-card Rider-Waite deck with Vietnamese interpretations, keywords, fortune-telling meanings. Exports `getCardImage(cardId)` for the card illustration require.
- `challengeTemplates.ts` — Predefined challenge templates (gratitude journal, positivity, luck rituals)
- `dailyTaskPool.ts` — Pool of daily tasks organized by category

### Theme (`src/theme/`)

- `Colors` — dark theme: bg `#0f0f1a`, accent `#f9a29b` (soft pink), cards `#1a1a3e`, input `#12122a`
- `Typography` — preset styles (h1, h2, h3, body, caption, tiny, button)

## Constraints

- Vietnamese-language UI and content throughout
- No test framework configured
- Uses Expo classic setup (not Expo Router)
- `newArchEnabled: true` in app.json
- Audio files generated via `node generate-audio.js` (creates flip.wav + celebrate.wav in assets/audio/)
