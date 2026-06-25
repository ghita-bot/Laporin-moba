import api from './api/api'

export const toggleLike = (
  reportId: number
) =>
  api.post('/likes', {
    reportId,
  })