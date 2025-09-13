import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    //  <Tabs screenOptions={{ headerShown: false }}>
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center", // Center the header title
        headerStyle: {
          backgroundColor: "#f8f8f8", // Optional: Add a background color to the header
        },
      }}
    >
      <Tabs.Screen
        name="movies"
        options={{
          title: "Movie",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="local-movies" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="music"
        options={{
          title: "Music",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="library-music" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="videos"
        options={{
          title: "Videos",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="video-collection" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="youtube"
        options={{
          title: "YouTube",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="youtube-searched-for" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="supervised-user-circle" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
