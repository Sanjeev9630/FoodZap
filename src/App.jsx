import { Suspense, lazy } from 'react'
import './App.css'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import { Body } from './components/Body'
import { FAQ } from './components/FAQ'
import { RestaurantMenu } from './components/RestaurantMenu'
import { Cart } from './components/Cart'
import { Login } from './components/Login'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { store } from './components/utils/Store'
import { QualityContainer } from './components/QualityContainer'
import { About } from './components/About'

// const About = lazy(() => import("./components/About"));

function Layout() {
  return <Provider store={store}>
    <Header/>
    <Outlet/>
    <Footer/>
  </Provider>
}

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />} >
            <Route index element={<Body />} />
            <Route path='aboutus' element={<About />} />
            {/* <Route 
              path='aboutus' 
              element={
                <Suspense fallback={<h1>Loading...</h1>}>
                  <About/>
                </Suspense>
              } /> */}
              <Route path='faq' element={<FAQ />} />
              <Route path='restaurant/:id' element={<RestaurantMenu />} />
              <Route path='cart' element={<Cart />} />
              <Route path='login' element={<Login />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
