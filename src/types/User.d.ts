import { Review } from './Review'
import { Watchlist } from './Watchlist'

export interface User {
  id: number
  name: string
  email: string
  password: string
  role: string
  reviews: Review[]
  watchlist: Watchlist[]
  createdAt: Date
}