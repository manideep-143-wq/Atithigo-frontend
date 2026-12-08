import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar/Navbar'
import ConsentBanner from '../components/common/ConsentBanner'
import Footer from '../components/common/Footer'
export default function MainLayout() {
  return (<><Navbar /><main className="mx-auto max-w-6xl px-4 py-8"><Outlet /></main><Footer /><ConsentBanner /></>)
}
