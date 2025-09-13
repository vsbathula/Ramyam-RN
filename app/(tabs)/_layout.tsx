import { MaterialIcons } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";
import { useUser } from "../../context/UserContext";

export default function TabLayout() {
  const { email } = useUser();

  // 👇 If not logged in, redirect to Sign In
  if (!email) {
    return <Redirect href="/" />;
  }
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
            <MaterialIcons
              name="youtube-searched-for"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons
              name="supervised-user-circle"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
