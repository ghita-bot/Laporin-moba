import api from './api/api'

export const getComments = (
  reportId: string
) =>
  api.get(
    `/comments/${reportId}`
  )

export const createComment = (
  reportId: number,
  message: string
) =>
  api.post('/comments', {
    reportId,
    message,
  })