import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import'./Footer.css'
import { assets } from '../assets/assets';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
function Footer() {
  return (
    <Container fluid>
        <Container>
            <Row  className='gy-3'>
                <Col lg={3}>
                    <img src={assets.logo} alt="" className="logo"/>
                </Col>
                <Col lg={3}>
                    <h4>MENU</h4>
                    <p>Home</p>
                    <p>About</p>
                    <p>Services</p>
                    <p>Testimonials</p>
                    <p>Blogs</p>
                    <p>Contact</p>
                </Col>
                <Col lg={3}>
                <h4>ACCOUNT</h4>
                    <p>Account</p>
                    <p>Checkout</p>
                    <p>Login</p>
                    <p>Regiter</p>
                    <p>Shopping</p>
                </Col>
                <Col lg={3}>
                <h4>NEWSLETTER</h4>
                    <p>Subscribe by newsletter and get update</p>
                    <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email:</Form.Label>
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>
      <Button variant="dark">Subscribe</Button>
                    </Form>
                </Col>
            </Row>
        </Container>
        <hr></hr>
        <p>copyright@2024</p>
    </Container>
  )
}

export default Footer