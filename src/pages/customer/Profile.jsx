import { useState } from 'react'
import FormInput from '../../components/forms/FormInput'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { useAuth } from '../../context/AuthContext'
import { useNotify } from '../../context/NotificationContext'
import useAsync from '../../hooks/useAsync'
import { clearEvents, getConsent, getEvents, setConsent } from '../../services/activityService'
import { getProfile, saveProfile } from '../../services/userService'
import { listOrders } from '../../services/orderService'
import { POINTS_RULE, loyaltyPoints, referralCode } from '../../services/loyaltyService'
import { fmtDate } from '../../utils/format'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const { notify } = useNotify()
  const [profile, setProfile] = useState(() => getProfile(user.id))
  const [name, setName] = useState(user.name)
  const [phone, setPhone] = useState(profile.phone)
  const [err, setErr] = useState({})
  const [addr, setAddr] = useState({ label: '', text: '' })
  const [addrErr, setAddrErr] = useState({})
  const [consent, setConsentState] = useState(getConsent)
  const [events, setEvents] = useState(getEvents)
  const [askClear, setAskClear] = useState(false)
  const { data: orders } = useAsync(() => listOrders(user.id), [])

  const commit = (p) => { saveProfile(user.id, p); setProfile(p) }

  const saveInfo = (e) => {
    e.preventDefault()
    const errs = {}
    if (name.trim().length < 2) errs.name = 'Enter your name.'
    if (phone && !/^[6-9]\d{9}$/.test(phone)) errs.phone = 'Enter a 10-digit Indian mobile number.'
    setErr(errs)
    if (Object.keys(errs).length) return
    updateUser({ name: name.trim() }); commit({ ...profile, phone }); notify('Profile saved')
  }
  const addAddress = (e) => {
    e.preventDefault()
    const errs = {}
    if (addr.label.trim().length < 2) errs.label = 'Give it a name, e.g. Home.'
    if (addr.text.trim().length < 8) errs.text = 'Enter the full address.'
    setAddrErr(errs)
    if (Object.keys(errs).length) return
    const first = profile.addresses.length === 0
    commit({ ...profile, addresses: [...profile.addresses, { id: Date.now(), label: addr.label.trim(), text: addr.text.trim(), isDefault: first }] })
    setAddr({ label: '', text: '' }); notify('Address saved')
  }
  const setDefault = (id) => commit({ ...profile, addresses: profile.addresses.map((a) => ({ ...a, isDefault: a.id === id })) })
  const removeAddress = (id) => {
    let list = profile.addresses.filter((a) => a.id !== id)
    if (list.length && !list.some((a) => a.isDefault)) list = list.map((a, i) => ({ ...a, isDefault: i === 0 }))
    commit({ ...profile, addresses: list })
  }
  const changeConsent = (on) => { setConsent(on ? 'granted' : 'denied'); setConsentState(on ? 'granted' : 'denied'); setEvents(getEvents()) }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-3xl font-extrabold">Your profile</h1>

      <form onSubmit={saveInfo} noValidate className="card space-y-3 p-5">
        <h2 className="text-xl font-bold">Personal details</h2>
        <FormInput id="p-name" label="Name" value={name} onChange={(e) => setName(e.target.value)} error={err.name} />
        <p className="text-sm text-ink-soft">Email: {user.email}</p>
        <FormInput id="p-phone" label="Mobile number" inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value)} error={err.phone} />
        <button className="btn-primary">Save</button>
      </form>

      <section className="card space-y-3 p-5" aria-labelledby="ad">
        <h2 id="ad" className="text-xl font-bold">Saved addresses</h2>
        {profile.addresses.length === 0 && <p className="text-ink-soft">No saved addresses yet.</p>}
        <ul className="space-y-2">{profile.addresses.map((a) => (
          <li key={a.id} className="flex flex-wrap items-center gap-2 rounded-xl bg-cream p-3 text-sm">
            <span className="flex-1"><b>{a.label}</b>{a.isDefault && <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-bold">Default</span>}<br />{a.text}</span>
            {!a.isDefault && <button className="btn-outline py-1 text-sm" onClick={() => setDefault(a.id)}>Make default</button>}
            <button className="btn-outline py-1 text-sm text-red-700" onClick={() => removeAddress(a.id)}>Delete</button>
          </li>))}</ul>
        <form onSubmit={addAddress} noValidate className="space-y-3 border-t border-ink/10 pt-3">
          <FormInput id="a-label" label="Label" value={addr.label} onChange={(e) => setAddr({ ...addr, label: e.target.value })} error={addrErr.label} />
          <FormInput id="a-text" label="Address" value={addr.text} onChange={(e) => setAddr({ ...addr, text: e.target.value })} error={addrErr.text} />
          <button className="btn-outline">Add address</button>
        </form>
        <p className="text-xs text-ink-soft">Your default address is filled in at checkout.</p>
      </section>

      <section className="card grid gap-4 p-5 sm:grid-cols-2" aria-labelledby="ly">
        <h2 id="ly" className="text-xl font-bold sm:col-span-2">Loyalty and referral</h2>
        <div><p className="text-sm text-ink-soft">Points</p><p className="font-display text-2xl font-extrabold">{loyaltyPoints(orders || [])}</p><p className="text-xs text-ink-soft">{POINTS_RULE}</p></div>
        <div><p className="text-sm text-ink-soft">Referral code</p><p className="font-display text-2xl font-extrabold">{referralCode(user)}</p></div>
      </section>

      <section className="card space-y-3 p-5" aria-labelledby="pv">
        <h2 id="pv" className="text-xl font-bold">Privacy</h2>
        <label className="flex items-center justify-between gap-3"><span>Remember my activity to improve suggestions<span className="block text-sm text-ink-soft">Records views, searches, cart adds and orders on this device. Off by default.</span></span>
          <input type="checkbox" className="h-5 w-5" checked={consent === 'granted'} onChange={(e) => changeConsent(e.target.checked)} /></label>
        {consent === 'granted' && (
          <div><p className="text-sm font-bold">Recent activity ({events.length})</p>
            <ul className="mt-1 max-h-40 space-y-1 overflow-y-auto text-sm text-ink-soft">{events.slice(0, 10).map((e, i) => <li key={i}>{e.type.replace(/_/g, ' ')} · {fmtDate(e.at)}</li>)}{events.length === 0 && <li>Nothing recorded yet.</li>}</ul>
            <button className="btn-outline mt-2 py-1.5 text-sm" onClick={() => setAskClear(true)}>Delete my activity data</button></div>
        )}
      </section>
      {askClear && <ConfirmDialog title="Delete activity data?" message="All recorded activity on this device will be removed." confirmLabel="Delete" onCancel={() => setAskClear(false)} onConfirm={() => { clearEvents(); setEvents([]); setAskClear(false); notify('Activity data deleted') }} />}
    </div>
  )
}
