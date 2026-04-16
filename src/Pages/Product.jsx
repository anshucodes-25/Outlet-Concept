import React from 'react'
import Phone from '../Pages/Phone'
import Laptop from '../Pages/Laptop'
import Ear from '../Pages/Earphones'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
    return (
        <>
            <div>
                <h2>Product Pages</h2>
                <nav>
                    <Link to={"phone"} >Phone</Link>
                    <Link to={"laptop"} >Laptop</Link>
                    <Link to={"Earphone"} >Earphone</Link>
                </nav>
                <div>
                    <Outlet/>
                </div>
            </div>
        </>
    )
}

export default Product