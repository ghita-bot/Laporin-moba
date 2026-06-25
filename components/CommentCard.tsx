import { View, Text, StyleSheet } from 'react-native'

export default function CommentCard({ comment }: any) {
  const initial = comment.name?.charAt(0)?.toUpperCase() ?? '?'

  return (
    <View style={styles.card}>
      <View style={styles.accentBar} />
      <View style={styles.row}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View>
        <View style={styles.content}>
          <Text style={styles.name}>@{comment.name}</Text>
          <Text style={styles.message}>{comment.message}</Text>
          <Text style={styles.time}>{new Date(comment.created_at).toLocaleString('id-ID')}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 12, paddingLeft: 16, marginBottom: 10, borderWidth: 1, borderColor: '#dbeafe', overflow: 'hidden', position: 'relative' },
  accentBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, backgroundColor: '#3b82f6', opacity: 0.7 },
  row: { flexDirection: 'row', gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#dbeafe', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 13, fontWeight: '800', color: '#2563eb' },
  content: { flex: 1 },
  name: { fontSize: 12, fontWeight: '700', color: '#2563eb', marginBottom: 4 },
  message: { fontSize: 13, color: '#475569', marginBottom: 6 },
  time: { fontSize: 10, color: '#94a3b8' },
})