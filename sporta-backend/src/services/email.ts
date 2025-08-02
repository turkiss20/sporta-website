import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export const sendBookingConfirmation = async (bookingData: any, language: string = 'en') => {
  try {
    const subject = language === 'ar'
      ? 'تأكيد حجزك في سبورتا'
      : 'SPORTA Booking Confirmation'
    const html = language === 'ar'
      ? `
        <h2>تم تأكيد حجزك!</h2>
        <p>شكراً لحجزك في سبورتا. إليك تفاصيل حجزك:</p>
        <ul>
          <li>الخدمة: ${bookingData.serviceName}</li>
          <li>التاريخ: ${bookingData.date}</li>
          <li>الوقت: ${bookingData.time}</li>
        </ul>
        <p>نتطلع لرؤيتك قريباً!</p>
      `
      : `
        <h2>Your booking is confirmed!</h2>
        <p>Thank you for booking with SPORTA. Here are your booking details:</p>
        <ul>
          <li>Service: ${bookingData.serviceName}</li>
          <li>Date: ${bookingData.date}</li>
          <li>Time: ${bookingData.time}</li>
        </ul>
        <p>We look forward to seeing you soon!</p>
      `
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: bookingData.customerEmail,
      subject,
      html,
    }
    await transporter.sendMail(mailOptions)
    return { success: true }
  } catch (error) {
    console.error('Error sending booking confirmation:', error)
    throw new Error('Failed to send booking confirmation')
  }
}

export const sendContactFormEmail = async (contactData: any, language: string = 'en') => {
  try {
    const subject = language === 'ar'
      ? 'نموذج اتصال جديد من سبورتا'
      : 'New Contact Form from SPORTA'
    const html = language === 'ar'
      ? `
        <h2>نموذج اتصال جديد</h2>
        <p>تم استلام نموذج اتصال جديد من موقع سبورتا:</p>
        <ul>
          <li>الاسم: ${contactData.name}</li>
          <li>البريد الإلكتروني: ${contactData.email}</li>
          <li>الرسالة: ${contactData.message}</li>
        </ul>
      `
      : `
        <h2>New Contact Form</h2>
        <p>A new contact form has been received from the SPORTA website:</p>
        <ul>
          <li>Name: ${contactData.name}</li>
          <li>Email: ${contactData.email}</li>
          <li>Message: ${contactData.message}</li>
        </ul>
      `
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject,
      html,
    }
    await transporter.sendMail(mailOptions)
    return { success: true }
  } catch (error) {
    console.error('Error sending contact form email:', error)
    throw new Error('Failed to send contact form email')
  }
}