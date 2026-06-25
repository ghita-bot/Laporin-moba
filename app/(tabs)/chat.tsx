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

// ─── Tokens (cyan family — beda dari Home yang biru gelap) ─
const C = {
  bg: '#f0f9ff',
  surface: '#ffffff',
  border: '#bae6fd',
  accentCyan: '#0ea5e9',
  accentCyanDark: '#0369a1',
  bubbleMe: '#0ea5e9',
  bubbleThem: '#ffffff',
  textPrimary: '#0c4a6e',
  textMuted: '#7ea8c4',
  chipBg: '#e0f2fe',
  chipText: '#0369a1',
  online: '#22c55e',
}

// ─── Date chip ────────────────────────────────────────────
function DateChip({ label }: { label: string }) {
  return (
    <View style={styles.chipWrap}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  )
}

// ─── Message bubble ───────────────────────────────────────
function MessageBubble({ item, userId }: { item: any; userId: number }) {
  const isMe = item.sender_id === userId
  return (
    <View style={[styles.msgRow, isMe ? styles.msgRowMe : styles.msgRowThem]}>
      <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
        <Text style={isMe ? styles.bubbleTextMe : styles.bubbleTextThem}>
          {item.message}
        </Text>
      </View>
      <Text style={styles.msgTime}>{item.time ?? ''}</Text>
    </View>
  )
}

// ─── Typing indicator ─────────────────────────────────────
function TypingIndicator() {
  return (
    <View style={styles.typingRow}>
      <View style={styles.typingAvatar}>
        <Text style={styles.typingAvatarText}>AD</Text>
      </View>
      <View style={styles.typingBubble}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={styles.typingDot} />
        ))}
      </View>
    </View>
  )
}

// ─── Chat Screen ──────────────────────────────────────────
export default function ChatScreen() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<any[]>([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const listRef = useRef<FlatList>(null)

  const fetchMessages = async () => {
    const res = await api.get(`/chat/${ADMIN_ID}`)
    setMessages(res.data)
    setLoading(false)
  }

  useEffect(() => {
    fetchMessages()
    const interval = setInterval(fetchMessages, 3000)
    return () => clearInterval(interval)
  }, [])

  const sendMessage = async () => {
    if (!text.trim()) return
    await api.post('/chat', { receiverId: ADMIN_ID, message: text })
    setText('')
    fetchMessages()
  }

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator color={C.accentCyan} size="large" />
        <Text style={styles.loadingText}>Loading messages...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.avatarWrap}>
          <View style={styles.adminAvatar}>
            <Text style={styles.adminAvatarText}>AD</Text>
          </View>
          <View style={styles.onlineDot} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.adminName}>Admin Support</Text>
          <Text style={styles.onlineLabel}>● Online</Text>
        </View>
      </View>

      {/* ── Messages ── */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(i) => i.id.toString()}
          contentContainerStyle={styles.listContent}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListHeaderComponent={<DateChip label="Today" />}
          renderItem={({ item }) => (
            <MessageBubble item={item} userId={user?.id} />
          )}
        />

        {/* ── Input ── */}
        <View style={styles.inputArea}>
          <TouchableOpacity style={styles.attachBtn}>
            {/* icon paperclip — bisa pakai @expo/vector-icons */}
            <Text style={{ color: C.textMuted, fontSize: 20 }}>⊕</Text>
          </TouchableOpacity>

          <View style={styles.inputWrap}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Type a message..."
              placeholderTextColor={C.textMuted}
              style={styles.input}
              multiline
              onSubmitEditing={sendMessage}
              returnKeyType="send"
            />
          </View>

          <TouchableOpacity
            onPress={sendMessage}
            style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]}
            disabled={!text.trim()}
          >
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

// ─── Styles ───────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  loadingText: { color: C.textMuted, fontSize: 14 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderBottomWidth: 1.5,
    borderBottomColor: C.border,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 11,
  },
  avatarWrap: { position: 'relative' },
  adminAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.accentCyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminAvatarText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: C.online,
    borderWidth: 2,
    borderColor: C.surface,
  },
  headerInfo: { flex: 1 },
  adminName: { fontSize: 15, fontWeight: '600', color: C.textPrimary },
  onlineLabel: { fontSize: 11, color: C.accentCyan, fontWeight: '500', marginTop: 1 },

  // List
  listContent: { paddingHorizontal: 14, paddingBottom: 10, paddingTop: 12 },

  // Date chip
  chipWrap: {
    alignSelf: 'center',
    backgroundColor: C.chipBg,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 10,
  },
  chipText: { fontSize: 11, fontWeight: '600', color: C.chipText },

  // Bubbles
  msgRow: { marginVertical: 4, maxWidth: '75%' },
  msgRowMe: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  msgRowThem: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  bubble: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 18 },
  bubbleMe: {
    backgroundColor: C.bubbleMe,
    borderBottomRightRadius: 4,
  },
  bubbleThem: {
    backgroundColor: C.bubbleThem,
    borderWidth: 1.5,
    borderColor: C.border,
    borderBottomLeftRadius: 4,
  },
  bubbleTextMe: { color: '#fff', fontSize: 13.5, lineHeight: 20 },
  bubbleTextThem: { color: C.textPrimary, fontSize: 13.5, lineHeight: 20 },
  msgTime: { fontSize: 10, color: C.textMuted, marginTop: 3, paddingHorizontal: 4 },

  // Typing
  typingRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginTop: 4 },
  typingAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: C.accentCyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typingAvatarText: { color: '#fff', fontSize: 8, fontWeight: '700' },
  typingBubble: {
    flexDirection: 'row',
    gap: 5,
    backgroundColor: C.surface,
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#7dd3fc',
  },

  // Input
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderTopWidth: 1.5,
    borderTopColor: C.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 9,
  },
  attachBtn: { padding: 4 },
  inputWrap: {
    flex: 1,
    backgroundColor: C.bg,
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 40,
    justifyContent: 'center',
  },
  input: {
    fontSize: 14,
    color: C.textPrimary,
    padding: 0,
    maxHeight: 100,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: C.accentCyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { opacity: 0.4 },
  sendIcon: { color: '#fff', fontSize: 16 },
})