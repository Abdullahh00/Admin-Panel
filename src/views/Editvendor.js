import React, { useState, useEffect } from "react";
import { useLocation, useHistory } from 'react-router-dom';
import axios from 'axios';

// react-bootstrap components
import {
  Button,
  Card,
  Form,
  Container,
  Row,
  Col
} from "react-bootstrap";

function EditVendor() {
  const history = useHistory();
  const location = useLocation();
  const [vendorData, setVendorData] = useState({
    id: '',
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    phoneNumber: '',
    totalOrders: '',
    // Non-editable fields initialized here
    totalRating: '',
    aspectTime: '',
    aspectQuality: '',
    aspectExpertise: '',
    category: '',
    approvalStatus:0,
  });

  useEffect(() => {
    if (location.state && location.state.entity) {
      const { 
        id, 
        first_name, 
        last_name, 
        email, 
        address, 
        phone_number, 
        total_orders, 
        total_rating,
        aspect_time,
        aspect_quality,
        aspect_expertise,
        category,
        approval_status
      } = location.state.entity;
      
      setVendorData({
        id: id,
        firstName: first_name,
        lastName: last_name,
        email: email,
        address: address,
        phoneNumber: phone_number,
        totalOrders: total_orders,
        totalRating: total_rating,
        aspectTime: aspect_time,
        aspectQuality: aspect_quality,
        aspectExpertise: aspect_expertise,
        category: category,
        approvalStatus:approval_status
      });
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVendorData({ ...vendorData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const vendorId = vendorData.id;
    const updatedVendorData = {
      first_name: vendorData.firstName,
      last_name: vendorData.lastName,
      email: vendorData.email,
      address: vendorData.address,
      phone_number: vendorData.phoneNumber,
      category:vendorData.category,
      approvalStatus:vendorData.approvalStatus,
      // Non-editable fields are not included in the update
    };

    axios.put(`http://localhost:3001/hazirjanab/editvendor/${vendorId}`, updatedVendorData)
      .then(response => {
        console.log(response.data);
        alert('Vendor updated');
        history.push('/admin/table');
      })
      .catch(error => {
        console.error("Error updating vendor:", error);
      });
  };

  return (
    <>
      <Container fluid>
        <Row>
          <Col md="12">
            <Card>
              <Card.Header>
                <Card.Title as="h4">Edit Vendor</Card.Title>
              </Card.Header>
              <Card.Body>
                <Form onSubmit={handleSubmit}>
                  {/* Editable Vendor Fields */}
                  <Row>
                    <Col className="pr-1" md="5">
                      <Form.Group>
                        <label>First Name</label>
                        <Form.Control
                          value={vendorData.firstName}
                          onChange={handleChange}
                          name="firstName"
                          type="text"
                        />
                      </Form.Group>
                    </Col>
                    <Col className="px-1" md="5">
                      <Form.Group>
                        <label>Last Name</label>
                        <Form.Control
                          value={vendorData.lastName}
                          onChange={handleChange}
                          name="lastName"
                          type="text"
                        />
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="2">
                      <Form.Group>
                        <label>Gender</label>
                        <Form.Control
                          as="select"
                          value={vendorData.gender}
                          onChange={handleChange}
                          name="gender"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>
    
                  <Row>
                    <Col className="pr-1" md="6">
                      <Form.Group>
                        <label>Email</label>
                        <Form.Control
                          value={vendorData.email}
                          onChange={handleChange}
                          name="email"
                          type="email"
                        />
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="6">
                      <Form.Group>
                        <label>Phone Number</label>
                        <Form.Control
                          value={vendorData.phoneNumber}
                          onChange={handleChange}
                          name="phoneNumber"
                          type="text"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  <Row>
                    <Col md="12">
                      <Form.Group>
                        <label>Address</label>
                        <Form.Control
                          value={vendorData.address}
                          onChange={handleChange}
                          name="address"
                          as="textarea"
                          rows={3}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
    
                  {/* Non-editable Fields Display */}
                  <Row>
                    <Col md="4">
                      <Form.Group>
                        <label>Total Rating</label>
                        <Form.Control
                          value={vendorData.totalRating}
                          disabled // Non-editable field
                        />
                      </Form.Group>
                    </Col>
                    <Col md="4">
                      <Form.Group>
                        <label>Aspect Time</label>
                        <Form.Control
                          value={vendorData.aspectTime}
                          disabled // Non-editable field
                        />
                      </Form.Group>
                    </Col>
                    <Col md="4">
                      <Form.Group>
                        <label>Aspect Quality</label>
                        <Form.Control
                          value={vendorData.aspectQuality}
                          disabled // Non-editable field
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  <Row>
                    <Col md="6">
                      <Form.Group>
                        <label>Aspect Expertise</label>
                        <Form.Control
                          value={vendorData.aspectExpertise}
                          disabled // Non-editable field
                        />
                      </Form.Group>
                    </Col>
                    <Col md="6">
                    <Form.Group>
                      <label>Category</label>
                      <Form.Control
                        as="select"
                        value={vendorData.category}
                        onChange={handleChange}
                        name="category"
                      >
                        <option value="">Select Category</option>
                        <option value="Plumber">Plumber</option>
                        <option value="Electrician">Electrician</option>
                        <option value="Mechanic">Mechanic</option>
                        <option value="Carpenter">Carpenter</option>
                      </Form.Control>
                    </Form.Group>
                    </Col>
                  </Row>
  
                  <Row>
                    <Col md="6">
                    <Form.Group>
                      <label>Approval Status</label>
                      <Form.Control
                        as="select"
                        value={vendorData.approvalStatus}
                        onChange={handleChange}
                        name="approvalStatus"
                      >
                        <option value="0">Not Approved</option>
                        <option value="1">Approved</option>
                      </Form.Control>
                    </Form.Group>
                    </Col>
                    <Col md="6">
                      <Form.Group>
                        <label>Total Orders</label>
                        <Form.Control
                          value={vendorData.totalOrders}
                          disabled // Non-editable field
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  {/* Update Profile Button */}
                  <Button
                    className="btn-fill pull-right"
                    type="submit"
                    variant="info"
                  >
                    Update Vendor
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

export default EditVendor;
