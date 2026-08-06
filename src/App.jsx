import { Route, Routes } from "react-router"

import MainLayout from "@/Main/MainLayout"
import HomePage from "@/pages/Home"
import ShopPage from "@/pages/Shop"
import ProductDetailPage from "@/pages/ProductDetail"
import AboutPage from "@/pages/About"
import ContactPage from "@/pages/Contact"
import CartPage from "@/pages/Cart"
import NotFoundPage from "@/pages/NotFound"

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="product/:id" element={<ProductDetailPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
