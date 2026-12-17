import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Registerpage from './pages/register/index.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import LoginPage from './pages/register/login.tsx'

const router = createBrowserRouter([
  {
     path: '/',
    element: <App />
  },
  {
    path: '/register',
    element: <Registerpage />
  },
  {
    path: '/login',
    element: <LoginPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
