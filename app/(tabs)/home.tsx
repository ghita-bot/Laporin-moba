import { useEffect, useState } from 'react'
import {
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from 'react-native'
import { Text, ActivityIndicator } from 'react-native-paper'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api/api'
import ReportCard from '../../components/ReportCard'
import { router } from 'expo-router'

export default function HomeScreen() {
  const { user } = useAuth()
  const [reports, setReports] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [stats, setStats] = useState({ total: 0, pending: 0, process: 0, done: 0 })

  const loadReports = async () => {
    try {
      const res = await api.get('/reports')
      setReports(res.data)

      const total = res.data.length
      const pending = res.data.filter((r: any) => r.status === 'PENDING').length
      const process = res.data.filter((r: any) => r.status === 'PROCESS').length
      const done = res.data.filter((r: any) => r.status === 'DONE').length
      setStats({ total, pending, process, done })
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    loadReports()
  }, [])

  const onRefresh = () => {
    setRefreshing(true)
    loadReports()
  }

  const filtered = reports.filter((r: any) =>
    r.title?.toLowerCase().includes(search.toLowerCase())
  )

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

      <FlatList
        data={filtered}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#3b82f6']} />}
        renderItem={({ item }) => <ReportCard report={item} />}
        ListHeaderComponent={
          <View>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.greeting}>Selamat datang,</Text>
                <Text style={styles.title}>{user?.name?.split(' ')[0] || 'User'}</Text>
              </View>
              <TouchableOpacity style={styles.avatar} onPress={() => router.push('/(tabs)/profile')}>
                <Text style={styles.avatarText}>{getInitials(user?.name || 'User')}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.searchBar}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Cari laporan..."
                placeholderTextColor="#aac4e8"
                style={styles.searchInput}
              />
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.total}</Text>
                <Text style={styles.statLabel}>Total</Text>
              </View>
              <View style={[styles.statCard, styles.statHighlight]}>
                <Text style={[styles.statValue, { color: '#eab308' }]}>{stats.pending}</Text>
                <Text style={styles.statLabel}>Pending</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={[styles.statValue, { color: '#3b82f6' }]}>{stats.process}</Text>
                <Text style={styles.statLabel}>Diproses</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={[styles.statValue, { color: '#22c55e' }]}>{stats.done}</Text>
                <Text style={styles.statLabel}>Selesai</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Laporan Terbaru</Text>
              <TouchableOpacity onPress={onRefresh}>
                <Text style={styles.seeAll}>Refresh</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
      />
      
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/create')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f5ff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f5ff' },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 20 },
  greeting: { fontSize: 12, color: '#7ea8c4', marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '700', color: '#0d2d6e' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#dbeafe', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 20, gap: 8 },
  searchIcon: { fontSize: 16, color: '#aac4e8' },
  searchInput: { flex: 1, fontSize: 14, color: '#0d2d6e', padding: 0 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#dbeafe', borderRadius: 14, padding: 12, alignItems: 'center' },
  statHighlight: { borderColor: '#3b82f6', backgroundColor: '#eff6ff' },
  statValue: { fontSize: 20, fontWeight: '700', color: '#0d2d6e' },
  statLabel: { fontSize: 10, color: '#7ea8c4', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#dbeafe', marginBottom: 16 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#0d2d6e' },
  seeAll: { fontSize: 12, color: '#3b82f6', fontWeight: '500' },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '600',
  },
})