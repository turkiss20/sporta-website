import { Request, Response } from 'express'
import { db } from '../services/firebase'
import { sendContactFormEmail } from '../services/email'

export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const { name, email, message, language = 'en' } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    // Save contact form submission to Firestore
    const contactRef = db.collection('contactSubmissions').doc()
    const contactId = contactRef.id
    const contactData = {
      id: contactId,
      name,
      email,
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
      language
    }
    await contactRef.set(contactData)
    // Send email notification
    await sendContactFormEmail(contactData, language)
    res.status(201).json({
      message: 'Contact form submitted successfully',
      contact: contactData
    })
  } catch (error) {
    console.error('Error submitting contact form:', error)
    res.status(500).json({ error: 'Failed to submit contact form' })
  }
}