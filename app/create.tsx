import { useState } from 'react'
import {
  ScrollView,
  Image,
  View,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { Text } from 'react-native-paper'
import { router } from 'expo-router'
import api from '../services/api/api'

const CATEGORIES = [
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'environment', label: 'Environment' },
  { key: 'safety', label: 'Safety' },
  { key: 'health', label: 'Health' },
  { key: 'facility', label: 'Public Facility' },
  { key: 'other', label: 'Other' },
]

export default function CreateReport() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')
  const [image, setImage] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    })
    if (!result.canceled) setImage(result.assets[0])
  }

  const submit = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Judul harus diisi')
      return
    }
    if (!category) {
      Alert.alert('Error', 'Pilih kategori')
      return
    }
    if (!city.trim()) {
      Alert.alert('Error', 'Kota harus diisi')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('description', description)
      formData.append('category', category)
      formData.append('city', city)
      if (image) {
        formData.append('image', {
          uri: image.uri,
          name: 'photo.jpg',
          type: 'image/jpeg',
        } as any)
      }
      await api.post('/reports', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      
      // Success - redirect ke home dengan parameter refresh
      Alert.alert('Berhasil', 'Laporan terkirim', [
        { 
          text: 'Lihat Laporan', 
          onPress: () => router.replace('/(tabs)/home?refresh=true')
        }
      ])
    } catch (err: any) {
      Alert.alert('Gagal', err.response?.data?.message || 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f5ff" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Buat Laporan Baru</Text>

        <TouchableOpacity style={[styles.imageUpload, image && styles.imageUploadFilled]} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image.uri }} style={styles.previewImage} resizeMode="cover" />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderText}>📷</Text>
              <Text style={styles.imagePlaceholderLabel}>Upload Foto</Text>
            </View>
          )}
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Judul Laporan"
          placeholderTextColor="#aac4e8"
          value={title}
          onChangeText={setTitle}
        />

        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              style={[styles.categoryChip, category === cat.key && styles.categoryChipActive]}
              onPress={() => setCategory(cat.key)}
            >
              <Text style={[styles.categoryChipText, category === cat.key && styles.categoryChipTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Kota"
          placeholderTextColor="#aac4e8"
          value={city}
          onChangeText={setCity}
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Deskripsi lengkap"
          placeholderTextColor="#aac4e8"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity style={[styles.submitButton, loading && styles.disabled]} onPress={submit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#ffffff" size="small" />
          ) : (
            <Text style={styles.submitButtonText}>Kirim Laporan</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f5ff' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '700', color: '#0d2d6e', marginBottom: 20 },
  imageUpload: { backgroundColor: '#fff', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#93c5fd', borderRadius: 18, height: 140, marginBottom: 20, overflow: 'hidden' },
  imageUploadFilled: { borderStyle: 'solid', padding: 0 },
  previewImage: { width: '100%', height: '100%' },
  imagePlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  imagePlaceholderText: { fontSize: 32 },
  imagePlaceholderLabel: { fontSize: 13, fontWeight: '500', color: '#7ea8c4' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#dbeafe', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#0d2d6e', marginBottom: 16 },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  categoryChip: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#dbeafe', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  categoryChipActive: { backgroundColor: '#3b82f6', borderColor: '#3b82f6' },
  categoryChipText: { fontSize: 12, color: '#7ea8c4' },
  categoryChipTextActive: { color: '#fff' },
  submitButton: { backgroundColor: '#3b82f6', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  disabled: { opacity: 0.6 },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
})