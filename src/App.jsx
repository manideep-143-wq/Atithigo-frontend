import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'
import RestaurantLayout from './layouts/RestaurantLayout'
import DeliveryLayout from './layouts/DeliveryLayout'
import AdminLayout from './layouts/AdminLayout'
import ProtectedRoute from './components/common/ProtectedRoute'
import Home from './pages/customer/Home'
import Login from './pages/customer/Login'
import Register from './pages/customer/Register'
import ForgotPassword from './pages/customer/ForgotPassword'
import Restaurants from './pages/customer/Restaurants'
import RestaurantDetail from './pages/customer/RestaurantDetail'
import FoodDetail from './pages/customer/FoodDetail'
import Cart from './pages/customer/Cart'
import Checkout from './pages/customer/Checkout'
import Orders from './pages/customer/Orders'
import OrderDetail from './pages/customer/OrderDetail'
import Track from './pages/customer/Track'
import Invoices from './pages/customer/Invoices'
import InvoicePage from './pages/customer/InvoicePage'
import Contact from './pages/customer/Contact'
import RestaurantHome from './pages/restaurant/RestaurantHome'
import RestaurantOrders from './pages/restaurant/RestaurantOrders'
import RestaurantMenu from './pages/restaurant/RestaurantMenu'
import RestaurantEarnings from './pages/restaurant/RestaurantEarnings'
import RestaurantProfile from './pages/restaurant/RestaurantProfile'
import DeliveryHome from './pages/delivery/DeliveryHome'
import DeliveryOrders from './pages/delivery/DeliveryOrders'
import DeliveryEarnings from './pages/delivery/DeliveryEarnings'
import DeliveryProfile from './pages/delivery/DeliveryProfile'
import AdminHome from './pages/admin/AdminHome'
import AdminUsers from './pages/admin/AdminUsers'
import AdminRestaurants from './pages/admin/AdminRestaurants'
import AdminOrders from './pages/admin/AdminOrders'
import AdminPartners from './pages/admin/AdminPartners'
import AdminPayments from './pages/admin/AdminPayments'
import AdminBilling from './pages/admin/AdminBilling'
import AdminCoupons from './pages/admin/AdminCoupons'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import Favorites from './pages/customer/Favorites'
import Offers from './pages/customer/Offers'
import Profile from './pages/customer/Profile'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} />
        <Route path="/food/:id" element={<FoodDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route element={<ProtectedRoute role="customer" />}>
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetail />} />
          <Route path="orders/:id/track" element={<Track />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="invoices/:orderId" element={<InvoicePage />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="/restaurant-portal" element={<ProtectedRoute role="restaurant" />}>
        <Route element={<RestaurantLayout />}>
          <Route index element={<RestaurantHome />} />
          <Route path="orders" element={<RestaurantOrders />} />
          <Route path="menu" element={<RestaurantMenu />} />
          <Route path="earnings" element={<RestaurantEarnings />} />
          <Route path="profile" element={<RestaurantProfile />} />
        </Route>
      </Route>

      <Route path="/delivery" element={<ProtectedRoute role="delivery" />}>
        <Route element={<DeliveryLayout />}>
          <Route index element={<DeliveryHome />} />
          <Route path="orders" element={<DeliveryOrders />} />
          <Route path="earnings" element={<DeliveryEarnings />} />
          <Route path="profile" element={<DeliveryProfile />} />
        </Route>
      </Route>

      <Route path="/admin" element={<ProtectedRoute role="admin" />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="restaurants" element={<AdminRestaurants />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="delivery-partners" element={<AdminPartners />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="billing" element={<AdminBilling />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="analytics" element={<AdminAnalytics />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
