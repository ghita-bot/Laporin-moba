export interface Report {
  id: number
  user_id: number

  title: string
  description: string

  category: string

  image_url: string

  city: string

  status: string

  likes: number

  comments: number

  created_at: string

  name: string

  avatar: string | null
}