import { useEffect, useRef, useState } from 'react'
import {
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native'
import { Text, ActivityIndicator } from 'react-native-paper'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api/api'

const ADMIN_ID = 1

export default function ChatScreen() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<any[]>([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const listRef = useRef<FlatList>(null)

  const fetchMessages = async () => {
    try {
      const res = await api.get(`/chat/${ADMIN_ID}`)
      setMessages(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
    const interval = setInterval(fetchMessages, 3000)
    return () => clearInterval(interval)
  }, [])

  const sendMessage = async () => {
    if (!text.trim()) return
    try {
      await api.post('/chat', { receiverId: ADMIN_ID, message: text })
      setText('')
      fetchMessages()
    } catch (err) {
      console.log(err)
    }
  }

  const formatTime = (date: string) => {
    const d = new Date(date)
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#0ea5e9" size="large" />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f9ff" />

      <View style={styles.header}>
        <View style={styles.avatarWrap}>
          <View style={styles.adminAvatar}>
            <Text style={styles.adminAvatarText}>AD</Text>
          </View>
          <View style={styles.onlineDot} />
        </View>
        <View>
          <Text style={styles.adminName}>Admin Support</Text>
          <Text style={styles.onlineLabel}>Online</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }: any) => {
            const isMe = item.sender_id === user?.id
            return (
              <View style={[styles.msgRow, isMe ? styles.msgRowMe : styles.msgRowThem]}>
                <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
                  <Text style={isMe ? styles.textMe : styles.textThem}>{item.message}</Text>
                </View>
                <Text style={styles.msgTime}>{formatTime(item.created_at)}</Text>
              </View>
            )
          }}
        />

        <View style={styles.inputArea}>
          <View style={styles.inputWrap}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Tulis pesan..."
              placeholderTextColor="#7ea8c4"
              style={styles.input}
              multiline
              returnKeyType="send"
              onSubmitEditing={sendMessage}
            />
          </View>
          <TouchableOpacity
            onPress={sendMessage}
            style={[styles.sendBtn, !text.trim() && styles.sendDisabled]}
            disabled={!text.trim()}
          >
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f9ff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f9ff' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#bae6fd', paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  avatarWrap: { position: 'relative' },
  adminAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0ea5e9', alignItems: 'center', justifyContent: 'center' },
  adminAvatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: '#22c55e', borderWidth: 2, borderColor: '#fff' },
  adminName: { fontSize: 16, fontWeight: '600', color: '#0c4a6e' },
  onlineLabel: { fontSize: 11, color: '#0ea5e9', fontWeight: '500', marginTop: 2 },
  listContent: { paddingHorizontal: 14, paddingBottom: 10, paddingTop: 12 },
  msgRow: { marginVertical: 4, maxWidth: '80%' },
  msgRowMe: { alignSelf: 'flex-end' },
  msgRowThem: { alignSelf: 'flex-start' },
  bubble: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18 },
  bubbleMe: { backgroundColor: '#0ea5e9', borderBottomRightRadius: 4 },
  bubbleThem: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#bae6fd', borderBottomLeftRadius: 4 },
  textMe: { color: '#fff', fontSize: 14 },
  textThem: { color: '#0c4a6e', fontSize: 14 },
  msgTime: { fontSize: 10, color: '#7ea8c4', marginTop: 4, paddingHorizontal: 4 },
  inputArea: { flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#bae6fd', paddingHorizontal: 12, paddingVertical: 10 },
  inputWrap: { flex: 1, backgroundColor: '#f0f9ff', borderWidth: 1, borderColor: '#bae6fd', borderRadius: 22, paddingHorizontal: 14, paddingVertical: 8, minHeight: 40, justifyContent: 'center' },
  input: { fontSize: 14, color: '#0c4a6e', padding: 0, maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0ea5e9', alignItems: 'center', justifyContent: 'center' },
  sendDisabled: { opacity: 0.4 },
  sendIcon: { color: '#fff', fontSize: 16 },
})