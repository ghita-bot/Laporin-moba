import api from './api/api'

export const getReports = () =>
  api.get('/reports')

export const getReport = (
  id: string
) =>
  api.get(`/reports/${id}`)

export const createReport = (
  formData: FormData
) =>
  api.post(
    '/reports',
    formData,
    {
      headers: {
        'Content-Type':
          'multipart/form-data',
      },
    }
  )