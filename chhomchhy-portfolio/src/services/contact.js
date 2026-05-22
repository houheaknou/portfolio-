import axios from 'axios'

/**
 * Sends contact form data to your backend or email service.
 * Replace the URL with your actual endpoint (e.g. Formspree, EmailJS, or own API).
 * For now, simulates a successful API call with a 1.5s delay.
 */
export async function sendContactMessage(payload) {
  // Uncomment and configure when you have a real endpoint:
  // return axios.post('https://formspree.io/f/YOUR_FORM_ID', payload)

  await new Promise((resolve) => setTimeout(resolve, 1500))
  return { success: true }
}
