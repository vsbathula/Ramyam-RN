import { registerRootComponent } from 'expo';
import { ExpoRoot } from 'expo-router';

export function App() {
//   Tells Expo Router to scan the `app/` folder
  const ctx = require.context('./app');
  return <ExpoRoot context={ctx} />;
}

// Tells Expo to use this as the app's root
registerRootComponent(App);
