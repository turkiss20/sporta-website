import { Router } from 'express'
import {
  getAvailableTimeSlots,
  createBooking,
  getBookings,
  cancelBooking
} from '../controllers/bookingController'

const router = Router()

router.get('/available-slots', getAvailableTimeSlots)
router.post('/', createBooking)
router.get('/', getBookings)
router.delete('/:bookingId', cancelBooking)

export default router