import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, ImageBackground, Dimensions } from 'react-native'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

export default function LandingPage() {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069' }}
      style={styles.background}
      blurRadius={2}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
        
        <View style={styles.overlay}>
          <View style={styles.content}>
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>L</Text>
              </View>
              <Text style={styles.appName}>laporin</Text>
            </View>

            <Text style={styles.tagline}>
              Laporkan masalah di kotamu, dapatkan solusi cepat
            </Text>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/login')}>
                <Text style={styles.loginButtonText}>Masuk</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.registerButton} onPress={() => router.push('/register')}>
                <Text style={styles.registerButtonText}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 80,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    fontSize: 42,
    fontWeight: '800',
    color: '#3b82f6',
  },
  appName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 22,
    paddingHorizontal: 32,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  loginButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  registerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
})