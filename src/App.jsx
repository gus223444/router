import './App.scss'
import { Routes, Route } from 'react-router'
import Header from './assets/components/Header'
import CartPage from './assets/pages/CartPage'
import DetailPage from './assets/pages/DetailPage'
import DonePage from './assets/pages/DonePage'
import MenuPage from './assets/pages/MenuPage'
import NotFound from './assets/pages/NotFound'

function App() {

  return (
    <>
      <Header />
      <main className='content'>
        <Routes>
          <Route path='/' element={<MenuPage/>}/>
          <Route path='/menu/:id' element={<DetailPage/>}/>
          <Route path='/cart' element={<CartPage/>}/>
          <Route path='/done' element={<DonePage/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </main>
    </>
  )
}

export default App
