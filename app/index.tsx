import { useEffect } from 'react'
import { router } from 'expo-router'
import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native'
import { useAuth } from '../context/AuthContext'

export default function Index() {
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace('/(tabs)/home')
      } else {
        router.replace('/modal')
      }
    }
  }, [user, loading])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f5ff" />
      <ActivityIndicator size="large" color="#3b82f6" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f5ff',
  },
})