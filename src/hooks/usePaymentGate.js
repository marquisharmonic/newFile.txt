import { useApp } from '../context/AppContext'

export function usePaymentGate() {
  const { state, dispatch } = useApp()

  const handleCheckout = () => {
    // TODO: Replace with live Stripe Checkout redirect
    // const stripeCheckoutUrl = import.meta.env.VITE_STRIPE_CHECKOUT_URL
    // window.location.href = stripeCheckoutUrl

    // DEV BYPASS — remove before production
    dispatch({ type: 'SET_PAID', payload: true })
  }

  return {
    isPaid: state.isPaid,
    handleCheckout,
  }
}
