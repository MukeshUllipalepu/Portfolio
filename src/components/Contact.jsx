import { useState } from 'react'
import styles from './Contact.module.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
    if (success) {
      setSuccess(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess(false)

    if (!validateForm()) {
      return
    }

    // Save message to localStorage
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || []
    const newMessage = {
      id: Date.now().toString(),
      ...formData,
      timestamp: new Date().toISOString()
    }
    messages.push(newMessage)
    localStorage.setItem('contactMessages', JSON.stringify(messages))

    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    })
    setSuccess(true)

    // Clear success message after 5 seconds
    setTimeout(() => {
      setSuccess(false)
    }, 5000)
  }

  return (
    <section className={styles.contact} id="contact">
      <h2 className={styles.sectionTitle}>Get In Touch</h2>
      <div className={styles.contactContainer}>
        <div className={styles.contactInfo}>
          <h3 className={styles.contactTitle}>Let's Connect</h3>
          <p className={styles.contactDescription}>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.contactForm}>
          {success && (
            <div className={styles.successMessage}>
              ✓ Message sent successfully! I'll get back to you soon.
            </div>
          )}

          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? styles.inputError : ''}
              placeholder="Your name"
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? styles.inputError : ''}
              placeholder="your.email@example.com"
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? styles.inputError : ''}
              placeholder="Your message..."
              rows="6"
            ></textarea>
            {errors.message && <span className={styles.error}>{errors.message}</span>}
          </div>

          <button type="submit" className={styles.submitButton}>
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact


