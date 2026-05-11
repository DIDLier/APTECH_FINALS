import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import type { ContactForm } from '../types'

const SERVICE_ID = 'service_qb71g12'
const TEMPLATE_ID = 'template_le744o5'
const PUBLIC_KEY = 'V-sRyho1dKt1DzIiT'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null)

  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    message: '',
  })

  const [errors, setErrors] = useState<Partial<ContactForm>>({})
  const [status, setStatus] = useState<FormStatus>('idle')

  const validate = (): boolean => {
    const newErrors: Partial<ContactForm> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required.'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.'
    }
    if (!form.message.trim()) {
      newErrors.message = 'Message is required.'
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof ContactForm]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { name: form.name, email: form.email, message: form.message },
        PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <main className="py-5" style={{ background: 'var(--light-bg)', minHeight: '90vh' }}>
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold display-5" style={{ color: 'var(--navy)' }}>Contact Me</h2>
          <div className="accent-line mx-auto mt-2" />
          <p className="text-muted mt-3">Have a question or want to connect? Send me a message!</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-7">

            {status === 'success' && (
              <div className="alert alert-success rounded-3 mb-4" role="alert">
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="alert alert-danger rounded-3 mb-4" role="alert">
                ❌ Something went wrong. Please try again.
              </div>
            )}

            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
              <form ref={formRef} onSubmit={handleSubmit} noValidate>

                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="Juan dela Cruz"
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label fw-semibold">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className={`form-control rounded-3 ${errors.message ? 'is-invalid' : ''}`}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                </div>

                <button
                  type="submit"
                  className="btn btn-accent w-100 py-2 fw-semibold"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <><span className="spinner-border spinner-border-sm me-2" role="status" />Sending...</>
                  ) : 'Send Message ✉️'}
                </button>

              </form>
            </div>

            <div className="text-center mt-4 text-muted small">
              <p>📍 Baguio City, Philippines</p>
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
