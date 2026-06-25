import { View, TouchableOpacity, StyleSheet, SafeAreaView, Alert, StatusBar } from 'react-native'
import { Text, ActivityIndicator } from 'react-native-paper'
import { useAuth } from '../../context/AuthContext'
import { router } from 'expo-router'

export default function ProfileScreen() {
  const { user, logout, loading } = useAuth()

  const handleLogout = async () => {
    Alert.alert('Konfirmasi', 'Yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          await logout()
          router.replace('/modal')
        },
      },
    ])
  }

  const getInitials = (name: string) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#3b82f6" size="large" />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f5ff" />
      <View style={styles.container}>
        <Text style={styles.pageTitle}>Profil</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(user?.name || 'User')}</Text>
            </View>
            <View>
              <Text style={styles.userName}>{user?.name}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleText}>{user?.role || 'User'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Keluar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f5ff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f5ff' },
  container: { flex: 1, padding: 20 },
  pageTitle: { fontSize: 28, fontWeight: '700', color: '#0d2d6e', marginBottom: 24 },
  profileCard: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: '#dbeafe', overflow: 'hidden', marginBottom: 24 },
  avatarSection: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 20, borderBottomWidth: 1, borderBottomColor: '#dbeafe' },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 22 },
  userName: { fontSize: 18, fontWeight: '700', color: '#0d2d6e' },
  roleBadge: { backgroundColor: '#eff6ff', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3, marginTop: 6, alignSelf: 'flex-start' },
  roleText: { fontSize: 11, fontWeight: '600', color: '#3b82f6' },
  divider: { height: 1, backgroundColor: '#f0f5ff' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  infoLabel: { fontSize: 13, color: '#7ea8c4' },
  infoValue: { fontSize: 13, fontWeight: '500', color: '#0d2d6e' },
  logoutButton: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#fecaca', borderRadius: 14, padding: 14, alignItems: 'center' },
  logoutButtonText: { fontSize: 14, fontWeight: '600', color: '#ef4444' },
})