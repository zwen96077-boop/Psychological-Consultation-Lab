import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import RoomPage from './pages/RoomPage'
import AtlasPage from './pages/AtlasPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/room/:thinkerId" element={<RoomPage />} />
          <Route path="/atlas" element={<AtlasPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
