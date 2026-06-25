import { useEffect, useState } from 'react'
import {
  ScrollView, View, Image, TouchableOpacity,
  TextInput, StyleSheet, SafeAreaView, Alert,
  ActivityIndicator,
} from 'react-native'
import { Text } from 'react-native-paper'
import { useLocalSearchParams, router } from 'expo-router'
import { Heart, MessageCircle, MapPin, Calendar, XCircle } from 'lucide-react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api/api'
import CommentCard from '../../components/CommentCard'

const statusStyle: Record<string, { bg: string; color: string; label: string }> = {
  PENDING: { bg: '#fef9c3', color: '#a16207', label: 'Pending' },
  PROCESS: { bg: '#dbeafe', color: '#1d4ed8', label: 'Diproses' },
  DONE: { bg: '#dcfce7', color: '#15803d', label: 'Selesai' },
  CANCELLED: { bg: '#fee2e2', color: '#dc2626', label: 'Dibatalkan' },
}

export default function ReportDetailPage() {
  const { id } = useLocalSearchParams()
  const { user } = useAuth()
  const [report, setReport] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [commentText, setCommentText] = useState('')
  const [loading, setLoading] = useState(true)
  const [liked, setLiked] = useState(false)
  const [cancelling, setCancelling] = useState(false)

  const fetchData = async () => {
    try {
      const [reportRes, commentRes] = await Promise.all([
        api.get(`/reports/${id}`),
        api.get(`/comments/${id}`),
      ])
      setReport(reportRes.data)
      setComments(commentRes.data)

      const stored = await AsyncStorage.getItem('likedReports')
      const likedList: number[] = JSON.parse(stored || '[]')
      setLiked(likedList.includes(Number(id)))
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [id])

  const handleLike = async () => {
    try {
      await api.post('/likes', { reportId: id })
      const stored = await AsyncStorage.getItem('likedReports')
      let list: number[] = JSON.parse(stored || '[]')

      if (list.includes(Number(id))) {
        list = list.filter((i) => i !== Number(id))
        setLiked(false)
      } else {
        list.push(Number(id))
        setLiked(true)
      }
      await AsyncStorage.setItem('likedReports', JSON.stringify(list))
      fetchData()
    } catch (err) {
      console.log(err)
    }
  }

  const sendComment = async () => {
    if (!commentText.trim()) return
    try {
      await api.post('/comments', { reportId: id, message: commentText })
      setCommentText('')
      fetchData()
    } catch (err) {
      console.log(err)
    }
  }

  const handleCancel = async () => {
    Alert.alert('Batalkan Laporan', 'Yakin ingin membatalkan laporan ini?', [
      { text: 'Tidak', style: 'cancel' },
      {
        text: 'Ya, Batalkan',
        style: 'destructive',
        onPress: async () => {
          setCancelling(true)
          try {
            await api.put(`/reports/${id}/cancel`)
            Alert.alert('Berhasil', 'Laporan telah dibatalkan')
            fetchData()
          } catch (err: any) {
            Alert.alert('Gagal', err.response?.data?.message || 'Gagal membatalkan')
          } finally {
            setCancelling(false)
          }
        },
      },
    ])
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#3b82f6" size="large" />
      </View>
    )
  }

  if (!report) {
    return (
      <View style={styles.center}>
        <Text>Laporan tidak ditemukan</Text>
      </View>
    )
  }

  const st = statusStyle[report.status?.toUpperCase()] || statusStyle.PENDING
  const isOwner = user?.id === report.user_id
  const canCancel = isOwner && report.status?.toUpperCase() === 'PENDING'

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: report.image_url }} style={styles.heroImage} resizeMode="cover" />

        <View style={styles.body}>
          <View style={styles.chipRow}>
            <View style={styles.chipCat}>
              <Text style={styles.chipCatText}>{report.category}</Text>
            </View>
            <View style={[styles.chipStatus, { backgroundColor: st.bg }]}>
              <Text style={[styles.chipStatusText, { color: st.color }]}>{st.label}</Text>
            </View>
          </View>

          <Text style={styles.title}>{report.title}</Text>
          <Text style={styles.desc}>{report.description}</Text>

          <View style={styles.metaRow}>
            <MapPin size={14} color="#7ea8c4" />
            <Text style={styles.metaText}>{report.city}</Text>
          </View>
          <Text style={styles.author}>@{report.name}</Text>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionItem} onPress={handleLike}>
              <Heart size={24} color={liked ? '#ec4899' : '#7ea8c4'} fill={liked ? '#ec4899' : 'none'} />
              <Text style={styles.actionCount}>{report.likes}</Text>
            </TouchableOpacity>
            <View style={styles.actionItem}>
              <MessageCircle size={20} color="#7ea8c4" />
              <Text style={styles.actionCount}>{report.comments}</Text>
            </View>
          </View>

          <Text style={styles.sectionLabel}>Komentar</Text>
          <View style={styles.commentInputRow}>
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Tulis komentar..."
              placeholderTextColor="#aac4e8"
              style={styles.commentInput}
              multiline
            />
            <TouchableOpacity
              style={[styles.commentSendBtn, !commentText.trim() && styles.disabled]}
              onPress={sendComment}
              disabled={!commentText.trim()}
            >
              <Text style={styles.commentSendText}>Kirim</Text>
            </TouchableOpacity>
          </View>

          {comments.map((c) => (
            <CommentCard key={c.id} comment={c} />
          ))}

          {canCancel && (
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={handleCancel}
              disabled={cancelling}
            >
              <XCircle size={18} color="#dc2626" />
              <Text style={styles.cancelBtnText}>
                {cancelling ? 'Membatalkan...' : 'Batalkan Laporan'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f5ff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f5ff' },
  heroImage: { width: '100%', height: 240 },
  body: { padding: 20 },
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  chipCat: { backgroundColor: '#eff6ff', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  chipCatText: { fontSize: 11, fontWeight: '600', color: '#1d4ed8' },
  chipStatus: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  chipStatusText: { fontSize: 11, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700', color: '#0d2d6e', marginBottom: 8 },
  desc: { fontSize: 14, color: '#7ea8c4', lineHeight: 21, marginBottom: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  metaText: { fontSize: 13, color: '#7ea8c4' },
  author: { fontSize: 13, fontWeight: '600', color: '#3b82f6', marginBottom: 16 },
  actionRow: { flexDirection: 'row', gap: 24, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#eff6ff', borderBottomWidth: 1, borderBottomColor: '#eff6ff', marginBottom: 24 },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionCount: { fontSize: 14, fontWeight: '600', color: '#0d2d6e' },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#0d2d6e', marginBottom: 10 },
  commentInputRow: { flexDirection: 'row', gap: 10, marginBottom: 16, alignItems: 'flex-end' },
  commentInput: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#dbeafe', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: '#0d2d6e', minHeight: 44 },
  commentSendBtn: { backgroundColor: '#3b82f6', borderRadius: 12, paddingHorizontal: 18, paddingVertical: 11 },
  commentSendText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  disabled: { opacity: 0.5 },
  cancelBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 20, backgroundColor: '#fff1f2', borderWidth: 1, borderColor: '#fecdd3', borderRadius: 14, padding: 14 },
  cancelBtnText: { fontSize: 14, fontWeight: '600', color: '#dc2626' },
})