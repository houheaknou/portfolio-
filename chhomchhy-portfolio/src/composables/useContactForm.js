import { reactive, ref } from 'vue'
import { sendContactMessage } from '@/services/contact.js'

export function useContactForm() {
  const form = reactive({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const errors = reactive({})
  const loading = ref(false)
  const submitted = ref(false)

  function validate() {
    Object.keys(errors).forEach((k) => delete errors[k])

    if (!form.name.trim())
      errors.name = 'Full name is required.'

    if (!form.email.trim())
      errors.email = 'Email address is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errors.email = 'Please enter a valid email address.'

    if (!form.subject.trim())
      errors.subject = 'Subject is required.'

    if (!form.message.trim())
      errors.message = 'Message is required.'
    else if (form.message.trim().length < 10)
      errors.message = 'Message must be at least 10 characters.'

    return Object.keys(errors).length === 0
  }

  async function submit() {
    if (!validate()) return

    loading.value = true
    try {
      await sendContactMessage({ ...form })
      submitted.value = true
      Object.assign(form, { name: '', email: '', phone: '', subject: '', message: '' })
    } finally {
      loading.value = false
    }
  }

  function reset() {
    submitted.value = false
  }

  return { form, errors, loading, submitted, submit, reset }
}
