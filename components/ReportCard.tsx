import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'
import { router } from 'expo-router'

export default function ReportCard({ report }: any) {
  const getStatusStyle = () => {
    switch (report.status) {
      case 'PROCESS':
        return { bg: '#eff6ff', text: '#1e40af' }
      case 'DONE':
        return { bg: '#f0fdf4', text: '#15803d' }
      case 'CANCELLED':
        return { bg: '#fff1f2', text: '#be123c' }
      default:
        return { bg: '#fffbeb', text: '#b45309' }
    }
  }
  
  const statusStyle = getStatusStyle()

  return (
    <TouchableOpacity style={styles.card} onPress={() => router.push(`/report/${report.id}`)} activeOpacity={0.92}>
      {report.image_url && (
        <Image source={{ uri: report.image_url }} style={styles.image} resizeMode="cover" />
      )}
      <View style={styles.body}>
        <View style={styles.badgeRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{report.category}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{report.status}</Text>
          </View>
        </View>
        
        <Text style={styles.title} numberOfLines={2}>{report.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{report.description}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.author}>@{report.name}</Text>
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>❤</Text>
              <Text style={styles.statText}>{report.likes}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>💬</Text>
              <Text style={styles.statText}>{report.comments}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#dbeafe',
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 140,
  },
  body: {
    padding: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoryBadge: {
    backgroundColor: '#eff6ff',
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  statusBadge: {
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    lineHeight: 20,
  },
  description: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 10,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  author: {
    fontSize: 11,
    color: '#3b82f6',
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    gap: 14,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statIcon: {
    fontSize: 11,
    color: '#94a3b8',
  },
  statText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
})