import React, { useState } from 'react'
// import React from 'react'
import ProductData from './ProductData';
import { Card, Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';



const ProductsCard = () => {

    const [items, SetItems] = useState(ProductData)

    return (
        <>
            <Container>

                {items.map((item) => (

                    <div className='d-inline-flex ' >
                        <Card className="shadow p-3 m-2 bg-body rounded" style={{ width: '18rem' }}>
                            <Card.Img style={{ height: '19rem'}} className="p-2" variant="top" className=' p-2' src={item.image} />
                            <Card.Body>
                                <Card.Title>{item.name}</Card.Title>    
                                <Card.Text>
                                    <h6>Price: {item.price}/-</h6>
                                    <p>Rating: {item.rating}</p>
                                    <p>Category: {item.category}</p>
                                    
                                </Card.Text>
                                <Button variant="primary">Add to Cart</Button>
                            </Card.Body>
                        </Card>
                    </div>

                ))}

            </Container >
        </>
    )
}

export default ProductsCard