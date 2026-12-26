import { BrowserRouter, Routes, Route } from "react-router-dom"
import { DataProvider } from "./context/DataContext"
import { lazy, Suspense, useEffect } from "react"
import { startMotion } from "./lib/motion"

import About from "./components/About"
import Channels from "./components/Channels"
import Contact from "./components/Contact"
import Experience from "./components/Experience"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Nav from "./components/Nav"
import Stack from "./components/Stack"
import Work from "./components/Work"

const Login = lazy(() => import("./pages/Login"))
const AdminLayout = lazy(() => import("./pages/Admin/AdminLayout"))
const AdminDashboard = lazy(() => import("./pages/Admin/AdminDashboard"))
const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"))

export const Portfolio = () => {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let stop: (() => void) | undefined
    const sync = () => {
      stop?.()
      stop = preference.matches ? undefined : startMotion()
    }
    sync()
    preference.addEventListener?.("change", sync)
    return () => {
      preference.removeEventListener?.("change", sync)
      stop?.()
    }
  }, [])

  return (
    <div className="portfolio">
      <a className="skip" href="#top">
        Skip to content
      </a>
      <Nav />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Experience />
        <Contact />
        <Channels />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Suspense fallback={<p role="status">Loading…</p>}>
          <Routes>
            {/* Public Portfolio Route */}
            <Route path="/" element={<Portfolio />} />

            {/* Admin Login Route */}
            <Route path="/login" element={<Login />} />

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </DataProvider>
  )
}
