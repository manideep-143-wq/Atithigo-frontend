import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormInput from '../../components/forms/FormInput'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const submit = (e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.'); setError(''); setSent(true) }
  return (
    <>
      <h1 className="text-2xl font-bold">Reset password</h1>
      {sent ? <p className="mt-4" role="status">If an account exists for {email}, a reset link will be sent. (Demo: no email is actually sent.)</p> : (
        <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
          <FormInput id="fp-email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
          <button className="btn-primary w-full">Send reset link</button>
        </form>
      )}
      <p className="mt-4 text-sm"><Link className="font-bold text-brand" to="/login">Back to log in</Link></p>
    </>
  )
}
