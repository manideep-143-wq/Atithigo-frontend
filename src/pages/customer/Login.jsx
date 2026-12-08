import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth, homeForRole } from '../../context/AuthContext'
import { DEMO_USERS, DEMO_PASSWORD } from '../../services/authService'
import Spinner from '../../components/common/Spinner'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e, creds = { email, password }) => {
    e?.preventDefault()
    if (!creds.email || !creds.password) return setError('Enter your email and password.')
    setBusy(true); setError('')
    try {
      const u = await login(creds.email, creds.password)
      navigate(from || homeForRole(u.role), { replace: true })
    } catch (err) { setError(err.message) } finally { setBusy(false) }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Log in</h1>
      <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
        <label className="block text-sm font-medium">Email
          <input className="input mt-1" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        <label className="block text-sm font-medium">Password
          <span className="relative mt-1 block">
            <input className="input pr-11" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <button type="button" className="absolute right-3 top-3" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Link className="block text-sm font-bold text-brand" to="/forgot-password">Forgot password?</Link>
        <button className="btn-primary w-full" disabled={busy}>{busy ? <Spinner label="Logging in" /> : 'Log in'}</button>
      </form>
      <div className="mt-6 border-t border-ink/10 pt-4">
        <p className="mb-2 text-sm font-bold">Demo access</p>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(DEMO_USERS).map(([role, u]) => (
            <button key={role} className="btn-outline py-1.5 text-sm capitalize" onClick={() => submit(null, { email: u.email, password: DEMO_PASSWORD })}>{role}</button>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink-soft">Password for all demo accounts: {DEMO_PASSWORD}</p>
      </div>
      <p className="mt-4 text-sm">New here? <Link className="font-bold text-brand" to="/register">Create an account</Link></p>
    </>
  )
}
