import React from 'react'
import './Product.css'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { all_products } from '../assets/assets';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
function Product() {
  return (
    <Container className='mt-5'>
        <h2 id="products">Latest Products</h2>
        <Row className='gy-3'>
            {
            all_products.map((product)=>{
                return(
                    <Col lg={4} key={product.id}>
                        <Card>
      <Card.Img variant="top" src={product.image} />
      <Card.Body>
        <Card.Title>Category:{product.category}</Card.Title>
        <Card.Text>
          {product.name}
        </Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item><del>$:{product.old_price}</del></ListGroup.Item>
        <ListGroup.Item>$:{product.new_price}</ListGroup.Item>
        
      </ListGroup>
      <Card.Body>
        <Card.Link href="#">Buy Now</Card.Link>
        <Card.Link href="#">Add Cart</Card.Link>
      </Card.Body>
    </Card>
                    </Col>
                )
            })    
            }
            
        </Row>
    </Container>
  )
}

export default Product