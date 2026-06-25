import api from './api/api'

export const getChatUsers =
  () => api.get('/chat/users')

export const getMessages = (
  userId: number
) =>
  api.get(`/chat/${userId}`)

export const sendMessage = (
  receiverId: number,
  message: string
) =>
  api.post('/chat', {
    receiverId,
    message,
  })