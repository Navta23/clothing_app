import React from 'react'
import Header from '../Components/Header'
import Product from '../Components/Product'
import AppDownload from '../Components/AppDownload'
import ContactForm from '../Components/ContactForm'
import Footer from '../Components/Footer'

function Home() {
  return (
    <div>
        <Header/>
        <Product/>
        <AppDownload/>
         <ContactForm/>
         <Footer/>
    </div>
  )
}

export default Home