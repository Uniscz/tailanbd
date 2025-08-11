const ASAAS_API_URL = 'https://api.asaas.com/v3'
const ASAAS_TOKEN = import.meta.env.VITE_ASAAS_TOKEN

if (!ASAAS_TOKEN) {
  console.warn('ASAAS_TOKEN not found in environment variables')
}

// Helper functions for Asaas API
export const asaas = {
  // Create a customer
  createCustomer: async (customerData) => {
    try {
      const response = await fetch(`${ASAAS_API_URL}/customers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'access_token': ASAAS_TOKEN
        },
        body: JSON.stringify(customerData)
      })
      
      const data = await response.json()
      return { data, error: response.ok ? null : data }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Create a payment
  createPayment: async (paymentData) => {
    try {
      const response = await fetch(`${ASAAS_API_URL}/payments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'access_token': ASAAS_TOKEN
        },
        body: JSON.stringify(paymentData)
      })
      
      const data = await response.json()
      return { data, error: response.ok ? null : data }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Get payment status
  getPayment: async (paymentId) => {
    try {
      const response = await fetch(`${ASAAS_API_URL}/payments/${paymentId}`, {
        headers: {
          'access_token': ASAAS_TOKEN
        }
      })
      
      const data = await response.json()
      return { data, error: response.ok ? null : data }
    } catch (error) {
      return { data: null, error }
    }
  }
}

