import { useState } from 'react'
import DataTable from '../../components/dashboard/DataTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import FormInput from '../../components/forms/FormInput'
import SafeImg from '../../components/common/SafeImg'
import VegMark from '../../components/food/VegMark'
import { useNotify } from '../../context/NotificationContext'
import { CATEGORIES } from '../../data/restaurants'
import { getAllFoods, saveAllFoods } from '../../services/menuStore'
import { inr } from '../../utils/format'
import { DEMO_RESTAURANT_ID } from './constants'

const BLANK = { name: '', price: '', category: CATEGORIES[0], veg: true, description: '', image: '' }
const MAX_IMG = 200 * 1024 // demo images are stored in the browser, so keep them small

export default function RestaurantMenu() {
  const { notify } = useNotify()
  const [all, setAll] = useState(getAllFoods)
  const [form, setForm] = useState(null) // null = closed, otherwise the item being added or edited
  const [errors, setErrors] = useState({})
  const [toDelete, setToDelete] = useState(null)
  const mine = all.filter((f) => f.restaurantId === DEMO_RESTAURANT_ID)

  const commit = (list) => { saveAllFoods(list); setAll(list) }
  const toggle = (id) => commit(all.map((f) => (f.id === id ? { ...f, available: f.available === false } : f)))

  const pickImage = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setErrors({ image: 'Choose an image file.' })
    if (file.size > MAX_IMG) return setErrors({ image: 'Image must be under 200 KB for this demo.' })
    const r = new FileReader()
    r.onload = () => { setForm((f) => ({ ...f, image: r.result })); setErrors((e) => ({ ...e, image: '' })) }
    r.readAsDataURL(file)
  }

  const save = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Enter the dish name.'
    if (!(Number(form.price) > 0)) errs.price = 'Enter a price above 0.'
    if (form.description.trim().length < 5) errs.description = 'Add a short description.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const item = { ...form, name: form.name.trim(), description: form.description.trim(), price: Number(form.price) }
    if (form.id) commit(all.map((f) => (f.id === form.id ? { ...f, ...item } : f)))
    else commit([...all, { ...item, id: Date.now(), restaurantId: DEMO_RESTAURANT_ID, mood: ['hungry'], available: true }])
    notify(form.id ? 'Dish updated' : 'Dish added'); setForm(null)
  }

  const columns = [
    { key: 'dish', label: 'Dish', render: (f) => <div className="flex items-center gap-3"><SafeImg src={f.image} alt={f.name} className="h-12 w-12 rounded-lg" /><span className="flex items-center gap-2"><VegMark veg={f.veg} />{f.name}</span></div> },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price', render: (f) => inr(f.price) },
    { key: 'available', label: 'Available', render: (f) => <label className="flex items-center gap-2"><input type="checkbox" checked={f.available !== false} onChange={() => toggle(f.id)} /><span>{f.available === false ? 'Hidden' : 'Visible'}</span></label> },
    { key: 'actions', label: 'Actions', render: (f) => <div className="flex gap-2"><button className="btn-outline py-1 text-sm" onClick={() => { setForm(f); setErrors({}) }}>Edit</button><button className="btn-outline py-1 text-sm text-red-700" onClick={() => setToDelete(f)}>Delete</button></div> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><h1 className="text-3xl font-extrabold">Menu</h1><button className="btn-primary" onClick={() => { setForm(BLANK); setErrors({}) }}>Add dish</button></div>
      <DataTable columns={columns} rows={mine} empty="No dishes yet. Add your first dish." />

      {form && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/50 p-4" role="dialog" aria-modal="true" aria-labelledby="mf">
          <form onSubmit={save} noValidate className="card my-8 w-full max-w-md space-y-3 p-6">
            <h2 id="mf" className="text-xl font-bold">{form.id ? 'Edit dish' : 'Add dish'}</h2>
            <FormInput id="m-name" label="Dish name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
            <FormInput id="m-price" label="Price (₹)" type="number" min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} error={errors.price} />
            <label className="block text-sm font-medium">Category<select className="input mt-1" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <fieldset className="flex gap-4 text-sm"><legend className="mb-1 font-medium">Food type</legend>
              <label className="flex items-center gap-1"><input type="radio" checked={form.veg} onChange={() => setForm({ ...form, veg: true })} />Vegetarian</label>
              <label className="flex items-center gap-1"><input type="radio" checked={!form.veg} onChange={() => setForm({ ...form, veg: false })} />Non-vegetarian</label>
            </fieldset>
            <FormInput id="m-desc" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} error={errors.description} />
            <label className="block text-sm font-medium">Photo (optional, under 200 KB)<input className="mt-1 block w-full text-sm" type="file" accept="image/*" onChange={(e) => pickImage(e.target.files[0])} /></label>
            {errors.image && <p role="alert" className="text-xs text-red-600">{errors.image}</p>}
            {form.image && <SafeImg src={form.image} alt="Preview" className="h-24 w-24 rounded-xl" />}
            <div className="flex justify-end gap-2 pt-2"><button type="button" className="btn-outline" onClick={() => setForm(null)}>Cancel</button><button className="btn-primary">Save dish</button></div>
          </form>
        </div>
      )}
      {toDelete && <ConfirmDialog title="Delete this dish?" message={`${toDelete.name} will be removed from your menu.`} confirmLabel="Delete" onCancel={() => setToDelete(null)} onConfirm={() => { commit(all.filter((f) => f.id !== toDelete.id)); setToDelete(null); notify('Dish deleted') }} />}
    </div>
  )
}
