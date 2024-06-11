import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import { Button, Card, Form, Container, Row, Col } from "react-bootstrap";
import CustomCheckbox from './CustomCheckbox';

function EditProduct() {
    const location = useLocation();
    const history = useHistory();
    const [productData, setProductData] = useState({
        id: '',
        name: '',
        description: '',
        quantity: 0,
        category: '',
        price: 0,
        availability: 1 // Assuming availability is a boolean. Adjust if it's otherwise
    });

    useEffect(() => {
        if (location.state && location.state.user) {
            const { id, name, description, quantity, category, price, availability } = location.state.user;
            setProductData({
                id,
                name,
                description,
                quantity,
                category,
                price,
                availability: availability === 1 ? true : false,
            });
        }
    }, [location.state]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData({ ...productData, [name]: value });
    };

    const handleCheckboxChange = (e) => {
        setProductData({ ...productData, availability: e.target.checked ? 1 : 0 });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const productId = productData.id;
        const dataToSend = { ...productData, availability: productData.availability ? 1 : 0 };
      
        axios.put(`http://localhost:3001/hazirjanab/editproduct/${productId}`, dataToSend)
            .then(response => {
                alert('Product updated');
                history.push('/admin/products');
            })
            .catch(error => {
                console.error("Error updating product:", error);
            });
    };

    return (
        <>
            <Container fluid>
                <Row>
                    <Col md="8">
                        <Card>
                            <Card.Header>
                                <Card.Title as="h4">Edit Product</Card.Title>
                            </Card.Header>
                            <Card.Body>
                                <Form onSubmit={handleSubmit}>
                                    {/* Form Fields */}
                                    <Row>
                                        <Col className="pr-1" md="6">
                                            <Form.Group>
                                                <label>Name</label>
                                                <Form.Control
                                                    value={productData.name}
                                                    onChange={handleChange}
                                                    name="name"
                                                    type="text"
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col className="px-1" md="6">
                                            <Form.Group>
                                                <label>Quantity</label>
                                                <Form.Control
                                                    value={productData.quantity}
                                                    onChange={handleChange}
                                                    name="quantity"
                                                    type="number"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col className="pr-1" md="6">
                                            <Form.Group>
                                                <label>Category</label>
                                                <Form.Control
                                                    value={productData.category}
                                                    onChange={handleChange}
                                                    name="category"
                                                    type="text"
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col className="px-1" md="6">
                                            <Form.Group>
                                                <label>Price</label>
                                                <Form.Control
                                                    value={productData.price}
                                                    onChange={handleChange}
                                                    name="price"
                                                    type="number"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col md="12">
                                            <Form.Group>
                                                <label>Description</label>
                                                <Form.Control
                                                    value={productData.description}
                                                    onChange={handleChange}
                                                    name="description"
                                                    as="textarea"
                                                    rows="3"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col md="12">
                                            <CustomCheckbox
                                            checked={productData.availability}
                                            onChange={handleCheckboxChange}
                                            label="Available"
                                            />
                                        </Col>
                                        </Row>
                                        <br></br>
                                    <Button
                                        className="btn-fill pull-right"
                                        type="submit"
                                        variant="info"
                                    >
                                        Update Product
                                    </Button>
                                    <div className="clearfix"></div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default EditProduct;
