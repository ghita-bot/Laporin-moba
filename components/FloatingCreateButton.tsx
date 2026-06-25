import { Tabs, router } from 'expo-router'
import { View, TouchableOpacity } from 'react-native'
import { House, MessageCircle, User, Plus } from 'lucide-react-native'

export default function TabsLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <House color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="chat"
          options={{
            title: 'Chat',
            tabBarIcon: ({ color, size }) => (
              <MessageCircle color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <User color={color} size={size} />
            ),
          }}
        />
      </Tabs>

      {/* FLOATING + BUTTON */}
      <TouchableOpacity
        onPress={() => router.push('/create')}
        style={{
          position: 'absolute',
          bottom: 30,
          right: 20,
          backgroundColor: '#3b82f6',
          width: 56,
          height: 56,
          borderRadius: 28,
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 5,
        }}
      >
        <Plus color="white" size={26} />
      </TouchableOpacity>
    </>
  )
}