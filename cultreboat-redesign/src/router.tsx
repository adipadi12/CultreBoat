import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Design from './pages/Design'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'design', element: <Design /> },
    ],
  },
])

export default function Router() {
  return <RouterProvider router={router} />
}   