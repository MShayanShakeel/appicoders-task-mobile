## Persisted Login with Redux – React Native Expo App

A simple React Native Expo app showing how to persist login using Redux Toolkit and redux-persist with AsyncStorage.

## 🚀 Features

-State management with Redux Toolkit
-Persist login state using redux-persist + AsyncStorage
-Navigation handled by React Navigation
-Mock login (accepts any non-empty credentials)
-Automatic screen navigation based on login status
-Login state stays saved even if app is restarted

## 📱 Screens

### LoginScreen

🚀 Features

-State management with Redux Toolkit
-Persist login state using redux-persist + AsyncStorage
-Navigation handled by React Navigation
-Mock login (accepts any non-empty credentials)
-Automatic screen navigation based on login status
-Login state stays saved even if app is restarted

### HomeScreen

- Displays welcome message with logged-in user's email
- Shows information about the persistence functionality
- Logout button that clears persisted state
- Automatically navigates back to Login screen after logout

## 🏗️ Project Structure

```
├── App.js                   # Main app with Redux Provider + PersistGate
├── src/
│   ├── store/
│   │   └── index.js         # Redux store setup with persist
│   ├── slices/
│   │   └── authSlice.js     # Authentication slice
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   └── HomeScreen.js
│   └── navigation/
│       └── AppNavigator.js  # Navigation logic
└── README.md
```

## 🛠️ Installation & Setup

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start the development server**:

   ```bash
   npx expo start
   ```

3. **Run on device/simulator**:
   - Scan the QR code with Expo Go app (Android/iOS)
   - Or press `i` for iOS simulator
   - Or press `a` for Android emulator

## 📚 Technologies Used

### Core Dependencies

- **React Native & Expo**: Cross-platform mobile development
- **@reduxjs/toolkit**: Modern Redux with simplified setup
- **redux-persist**: Persist Redux state to AsyncStorage
- **@react-native-async-storage/async-storage**: Local storage for React Native
- **@react-navigation/native**: Navigation library
- **@react-navigation/stack**: Stack navigator for screen transitions

### Key Features Implemented

#### Redux Toolkit Integration

- Uses `createSlice` for simplified reducer logic
- Configured with `configureStore` for optimal defaults
- Includes middleware for handling serialization with redux-persist

#### Redux Persist Configuration

- Persists only the `auth` slice to optimize performance
- Uses AsyncStorage as the storage engine
- Includes proper serialization handling
- PersistGate component ensures state rehydration before app render

#### Conditional Navigation

- Navigation structure changes based on authentication state
- Automatic routing without manual navigation calls
- Clean separation between authenticated and non-authenticated flows

## 🔧 How It Works

### Authentication Flow

1. **Cold Start**: App checks for persisted authentication state
2. **If Authenticated**: Directly opens HomeScreen
3. **If Not Authenticated**: Shows LoginScreen
4. **Login Process**: Any non-empty credentials trigger authentication
5. **State Persistence**: Login state is automatically saved to AsyncStorage
6. **Logout Process**: Clears both Redux state and persisted data

### State Management

The app uses a simple auth slice with three properties:

```javascript
{
  isAuthenticated: boolean,  // Controls navigation flow
  user: object,             // User data object
  email: string            // User's email addresss
}
```

### Persistence Testing

To test the persistence functionality:

1. **Login** with any non-empty credentials
2. **Kill the app** completely (don't just minimize)
3. **Reopen the app**
4. **Observe**: You should land directly on the HomeScreen

This demonstrates that the authentication state survived the app restart.

## 🎯 Demo Instructions

### Basic Flow Test

1. Open the app → Should show LoginScreen
2. Try empty credentials → Should show validation error
3. Enter any non-empty email and password → Should login successfully
4. See HomeScreen with welcome message and your email
5. Tap Logout → Should return to LoginScreen

### Persistence Flow Test

1. Login successfully to reach HomeScreen
2. **Force quit the app** (double-tap home button and swipe up, or use recent apps)
3. **Reopen the app from scratch**
4. **Expected Result**: Should open directly to HomeScreen (not LoginScreen)
5. Your email should still be displayed
6. Logout to reset the state

## 🔍 Code Highlights

### Store Configuration with Persistence

```javascript
const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["auth"], // Only auth will be persisted
};

const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});
```

### Conditional Navigation

```javascript
{
  isAuthenticated ? (
    <Stack.Screen name="Home" component={HomeScreen} />
  ) : (
    <Stack.Screen name="Login" component={LoginScreen} />
  );
}
```

### App Wrapper with PersistGate

```javascript
<Provider store={store}>
  <PersistGate loading={<LoadingScreen />} persistor={persistor}>
    <AppNavigator />
  </PersistGate>
</Provider>
```

## 🚨 Notes

- This is a **demo application** with mock authentication
- **Any non-empty credentials will work** for login
- Real applications should implement proper authentication with secure APIs
- The persistence mechanism works the same with real authentication flows

## 📱 Compatible Platforms

- ✅ iOS (Simulator & Device)
- ✅ Android (Emulator & Device)
- ✅ Expo Go app

## 🤝 Contributing

-You can fork and improve by adding:
-Real authentication API
-Form validation
-Loading states / errors
-Biometric login
-Multi-user support

---

**Built with using React Native, Expo, and Redux Toolkit**
