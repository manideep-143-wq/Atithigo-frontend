import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormInput from '../../components/forms/FormInput'
import { useAuth } from '../../context/AuthContext'
import { useNotify } from '../../context/NotificationContext'

const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a 10-digit Indian mobile number.'
  if (v.password.length < 8) e.password = 'Use at least 8 characters.'
  if (v.confirm !== v.password) e.confirm = 'Passwords do not match.'
  return e
}

export default function Register() {
  const { register } = useAuth()
  const { notify } = useNotify()
  const navigate = useNavigate()
  const [v, setV] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    try { await register({ name: v.name.trim(), email: v.email.trim(), phone: v.phone, password: v.password }); notify('Account created. Use code WELCOME50 on your first order.'); navigate('/') }
    catch (err) { setErrors({ form: err.message }) } finally { setBusy(false) }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Create your account</h1>
      <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
        <FormInput id="name" label="Full name" value={v.name} onChange={on('name')} error={errors.name} autoComplete="name" />
        <FormInput id="email" label="Email" type="email" value={v.email} onChange={on('email')} error={errors.email} autoComplete="email" />
        <FormInput id="phone" label="Mobile number" inputMode="numeric" maxLength={10} value={v.phone} onChange={on('phone')} error={errors.phone} autoComplete="tel" />
        <FormInput id="password" label="Password" type="password" value={v.password} onChange={on('password')} error={errors.password} autoComplete="new-password" />
        <FormInput id="confirm" label="Confirm password" type="password" value={v.confirm} onChange={on('confirm')} error={errors.confirm} autoComplete="new-password" />
        {errors.form && <p role="alert" className="text-sm text-red-600">{errors.form}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
      <p className="mt-4 text-sm">Already have an account? <Link className="font-bold text-brand" to="/login">Log in</Link></p>
    </>
  )
}
