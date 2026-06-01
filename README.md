# Habit Tracker

Habit Tracker is a React Native mobile application for building and maintaining daily habits.
Users can create personal habits, track daily progress, monitor streaks, view statistics, and stay motivated with daily quotes.

## Developed by:

Name and Surname: Anastasiia Samborska
Student id: 55936
Group: Mobile devices programming languages L1

---

## Screenshots

### Home Screen

![Home Screen](screenshots/home.jpg)

### Habit Details

![Habit Details](screenshots/details.jpg)

### Statistics

![Statistics](screenshots/statistics.jpg)

### Profile

![Profile](screenshots/profile.jpg)

### Catalog

![Catalog](screenshots/catalog.jpg)

---

# Features

## Habit Creation and Management

The application allows users to create and manage personal habits.

Users can:

- Create new habits with a custom title and description
- Edit existing habit information
- Delete habits that are no longer needed
- Prevent duplicate habit creation using validation
- Add optional reminder time for each habit
- Attach custom images from the device gallery

---

## Daily Habit Tracking

Users can track their daily habit progress.

The application allows users to:

- Mark a habit as completed for the current day
- Undo today's completion
- Automatically save completed dates
- View whether a habit was completed today

## The app stores completion history and uses it to calculate user progress.

## Streak System

The application includes a habit streak calculation system.

Implemented functionality:

- Calculates current active streak
- Tracks the longest achieved streak
- Automatically resets streak when days are missed
- Updates streak after completing or undoing a habit

## The streak system is based on stored completion dates instead of simple counters, which keeps the progress accurate after reopening the app.

## Habit Search and Filtering

The Home screen provides tools for quickly finding habits.

Implemented:

### Search

Users can search habits by title.

Search updates automatically while typing.

### Filters

Users can filter habits by:

- All habits
- Completed habits
- Active habits

---

## Habit Catalog

The application includes a predefined catalog of recommended habits.

Users can:

- Browse suggested habits
- Add catalog habits with one click
- Avoid adding the same habit twice

## The catalog helps new users start using the application faster.

## Statistics Dashboard

The Statistics screen provides an overview of user progress.

Displayed information:

- Total number of habits
- Completed habits
- Active habits
- Habit progress statistics (progress chart and calendar)

Progress chart displays habit completion statistics.
Calendar displays days when habits were completed.
Statistics are calculated dynamically based on saved habit data.

Implemented with:

- React Native Chart Kit
- React Native SVG
- React Native Calendars

---

## Profile Screen

The Profile screen contains application information and user options.

Features:

- Application information
- Current version
- Developer information
- Daily motivational quote
- Clear all application data option

---

## External API Integration

The application integrates an external motivational quotes API.

The API feature includes:

- Fetching daily motivational quotes
- Displaying quote text and author
- Handling loading state
- Handling API errors

Implementation details:

- REST API
- fetch()
- async/await
- TypeScript interfaces for API response

---

## Offline Data Storage

The application supports offline usage.

All habit data is stored locally using AsyncStorage.

Saved information:

- Created habits
- Images
- Completion history
- Streak information
- Reminder data

## Users can close and reopen the application without losing progress.

## Image Support

The application integrates native image functionality.

Users can:

- Open device gallery
- Select habit images
- Save selected images
- Display images inside habit cards and details

Used technology:

- Expo Image Picker

---

## Haptic Feedback

The application uses native device feedback.

Implemented for:

- Important user actions
- Delete actions
- Better interaction experience

Used technology:

- Expo Haptics

---

## Swipe Actions

The application supports gesture based interactions.

Users can:

- Swipe habit cards
- Quickly delete habits

Used technology:

- React Native Gesture Handler

---

## Validation and Error Handling

The project includes input validation and error handling.

Validation covers:

- Empty habit titles
- Incorrect input
- Duplicate habits
- Invalid reminder format

Error handling includes:

- Storage errors
- API request errors
- Invalid user actions

---

## Performance Optimization

The application includes React performance improvements.

Implemented:

- useMemo for expensive filtering operations
- useCallback for optimized function references
- Optimized FlatList rendering
- Component separation

---

# Tech Stack

- React Native
- Expo
- TypeScript
- Expo Router
- React Context API
- AsyncStorage
- Jest
- REST API
- React Native Gesture Handler

---

# Native Features

The application uses device features:

- Image Picker
- Gallery access
- Haptic feedback

---

# Testing

The project includes automated tests using Jest.

Test coverage:

- Validation logic
- Storage service
- External API handling

---
