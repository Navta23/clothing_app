import React from 'react'
import Container from 'react-bootstrap/Container';
import { assets } from '../assets/assets';
import './AppDownload.css'
function AppDownload() {
  return (
    <Container className='my-5 appdownload'>
        <h2 id="appdownload">For Better Experience Download App</h2>
        <div class="d-flex justify-content-center">
            <img src={assets.app_store} alt=""  className='img-fluid'/>
            <img src={assets.play_store} alt="" className='img-fluid'/>
        </div>
    </Container>
  )
}

export default AppDownload