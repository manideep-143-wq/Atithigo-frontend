import { useState } from 'react'
import FormInput from '../../components/forms/FormInput'
const FAQ = [
  ['How is the delivery time estimated?', 'We add cooking time, rider pickup time and travel time. It is an estimate and can change.'],
  ['Can I cancel my order?', 'Yes, until the restaurant starts preparing your food. Open the order and choose Cancel.'],
  ['Is my payment real?', 'In this demo version no real payment is taken.'],
]
export default function Contact() {
  const [sent, setSent] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-3xl font-extrabold">Help and support</h1>
      <section aria-labelledby="faq"><h2 id="faq" className="mb-3 text-xl font-bold">Common questions</h2>
        {FAQ.map(([q, a]) => <details key={q} className="card mb-2 p-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 text-ink-soft">{a}</p></details>)}
      </section>
      <section className="card p-5">
        <h2 className="mb-3 text-xl font-bold">Message support</h2>
        {sent ? <p role="status">Thanks. Your message was saved in this demo (nothing was sent).</p> : (
          <form className="space-y-3" noValidate onSubmit={(e) => { e.preventDefault(); msg.trim().length < 10 ? setErr('Please write at least 10 characters.') : setSent(true) }}>
            <label className="block text-sm font-medium">Order ID (optional)<input className="input mt-1" /></label>
            <FormInput id="msg" label="How can we help?" value={msg} onChange={(e) => setMsg(e.target.value)} error={err} />
            <button className="btn-primary">Send</button>
          </form>)}
      </section>
    </div>
  )
}
