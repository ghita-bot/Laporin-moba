  import api from './api/api'

  export const loginUser = (
    email: string,
    password: string
  ) => {
    return api.post('/auth/login', {
      email,
      password,
    })
  }

  export const registerUser = (
    name: string,
    email: string,
    password: string
  ) => {
    return api.post('/auth/register', {
      name,
      email,
      password,
    })
  }