import React from 'react'
import { Outlet,Link } from 'react-router-dom'

const Layout = () => {
  return (
       <>
           <div>
              <header>
                <h1>My Shop</h1>

                <nav>
                    <Link to={'/'}>Home</Link>
                    <Link to={'/about'}>About</Link>
                    <Link to={'/product'}>Product</Link>
                </nav>
              </header>

              <main>
                <Outlet/>
              </main>
           </div>
        </>
  )
}

export default Layout