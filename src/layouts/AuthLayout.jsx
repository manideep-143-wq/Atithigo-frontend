import { Link, Outlet } from 'react-router-dom'
import Logo from '../components/common/Logo'
export default function AuthLayout() {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex justify-center"><Logo /></Link>
        <div className="card p-6"><Outlet /></div>
      </div>
    </div>
  )
}
