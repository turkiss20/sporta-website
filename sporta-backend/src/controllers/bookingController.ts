import { Request, Response } from 'express'
import { db } from '../services/firebase'
import { getAvailableSlots, createCalendarEvent } from '../services/calendar'
import { sendBookingConfirmation } from '../services/email'

export const getAvailableTimeSlots = async (req: Request, res: Response) => {
  try {
    const { date } = req.query
    if (!date) {
      return res.status(400).json({ error: 'Date is required' })
    }
    const availableSlots = await getAvailableSlots(date as string)
    res.status(200).json({ availableSlots })
  } catch (error) {
    console.error('Error getting available slots:', error)
    res.status(500).json({ error: 'Failed to get available slots' })
  }
}

export const createBooking = async (req: Request, res: Response) => {
  try {
    const {
      serviceId,
      serviceName,
      date,
      time,
      customerName,
      customerEmail,
      customerPhone,
      language = 'en'
    } = req.body
    if (!serviceId || !serviceName || !date || !time || !customerName || !customerEmail || !customerPhone) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    // Check if the slot is still available
    const availableSlots = await getAvailableSlots(date)
    if (!availableSlots.includes(time)) {
      return res.status(400).json({ error: 'Selected time slot is no longer available' })
    }
    // Create booking in Firestore
    const bookingRef = db.collection('bookings').doc()
    const bookingId = bookingRef.id
    const bookingData = {
      id: bookingId,
      serviceId,
      serviceName,
      date,
      time,
      customerName,
      customerEmail,
      customerPhone,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      language
    }
    await bookingRef.set(bookingData)
    // Create calendar event
    await createCalendarEvent(bookingData)
    // Send confirmation email
    await sendBookingConfirmation(bookingData, language)
    res.status(201).json({
      message: 'Booking created successfully',
      booking: bookingData
    })
  } catch (error) {
    console.error('Error creating booking:', error)
    res.status(500).json({ error: 'Failed to create booking' })
  }
}

export const getBookings = async (req: Request, res: Response) => {
  try {
    const { customerEmail } = req.query
    if (!customerEmail) {
      return res.status(400).json({ error: 'Customer email is required' })
    }
    const bookingsSnapshot = await db
      .collection('bookings')
      .where('customerEmail', '==', customerEmail)
      .orderBy('createdAt', 'desc')
      .get()
    const bookings = bookingsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    res.status(200).json({ bookings })
  } catch (error) {
    console.error('Error getting bookings:', error)
    res.status(500).json({ error: 'Failed to get bookings' })
  }
}

export const cancelBooking = async (req: Request, res: Response) => {
  try {
    const { bookingId } = req.params
    if (!bookingId) {
      return res.status(400).json({ error: 'Booking ID is required' })
    }
    const bookingRef = db.collection('bookings').doc(bookingId)
    const bookingDoc = await bookingRef.get()
    if (!bookingDoc.exists) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    await bookingRef.update({
      status: 'cancelled',
      updatedAt: new Date().toISOString()
    })
    res.status(200).json({
      message: 'Booking cancelled successfully'
    })
  } catch (error) {
    console.error('Error cancelling booking:', error)
    res.status(500).json({ error: 'Failed to cancel booking' })
  }
}