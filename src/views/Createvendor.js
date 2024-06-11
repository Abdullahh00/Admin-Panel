import React, { useState } from "react";
import { useHistory } from 'react-router-dom';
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

function CreateVendor() {
  const history = useHistory();
  const [passwordConfirm, setPasswordConfirm] = useState('');

  // Initialize vendor state with vendor-specific attributes
  const [vendorData, setVendorData] = useState({
    firstName: '',
    lastName: '',
    password: '',
    email: '',
    address: '',
    phoneNumber: '',
    totalRating: 0, // This is a display-only field
    aspectTime: 0, // This is a display-only field
    aspectQuality: 0, // This is a display-only field
    aspectExpertise: 0, // This is a display-only field
    category: '',
    approvalStatus: 0, // default to 'not approved'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVendorData({ ...vendorData, [name]: value });
  };

  const handleApprovalChange = (e) => {
    setVendorData({ ...vendorData, approvalStatus: e.target.value === 'Approved' ? 1 : 0 });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (vendorData.password !== passwordConfirm) {
      alert("Passwords do not match!");
      return; // Prevent form submission if passwords don't match
    }

    const updatedVendorData = {
      First_name: vendorData.firstName,
      Last_name: vendorData.lastName,
      Email: vendorData.email,
      Password: vendorData.password, // Caution with password handling
      Address: vendorData.address,
      Phone_number: vendorData.phoneNumber,
      Category: vendorData.category,
      Approval_status: vendorData.approvalStatus,
      // Do not include images and ratings in the submission
    };

    // Replace the URL with your API endpoint
    axios.post(`http://localhost:3001/hazirjanab/createvendor`, updatedVendorData)
      .then(response => {
        console.log(response.data);
        alert('Vendor created');
        history.push('/admin/table');
      })
      .catch(error => {
        console.error("Error creating vendor:", error);
      });
  };

  return (
    <>
      <Container fluid>
        <Row>
          <Col md="8">
            <Card>
              <Card.Header>
                <Card.Title as="h4">Create Vendor</Card.Title>
              </Card.Header>
              <Card.Body>
                <Form onSubmit={handleSubmit}>
                  {/* First Name and Last Name */}
                  <Row>
                    <Col className="pr-1" md="6">
                      <Form.Group>
                        <label>First Name</label>
                        <Form.Control
                          value={vendorData.firstName}
                          onChange={handleChange}
                          name="firstName"
                          type="text"
                          placeholder="First Name"
                        />
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="6">
                      <Form.Group>
                        <label>Last Name</label>
                        <Form.Control
                          value={vendorData.lastName}
                          onChange={handleChange}
                          name="lastName"
                          type="text"
                          placeholder="Last Name"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Email and Password */}
                  <Row>
                    <Col className="pr-1" md="6">
                      <Form.Group>
                        <label>Email</label>
                        <Form.Control
                          value={vendorData.email}
                          onChange={handleChange}
                          name="email"
                          type="email"
                          placeholder="Email"
                        />
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="6">
                      <Form.Group>
                        <label>Password</label>
                        <Form.Control
                          value={vendorData.password}
                          onChange={handleChange}
                          name="password"
                          type="password"
                          placeholder="Password"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Confirm Password */}
                  <Row>
                    <Col md="12">
                      <Form.Group>
                        <label>Confirm Password</label>
                        <Form.Control
                          value={passwordConfirm}
                          onChange={(e) => setPasswordConfirm(e.target.value)}
                          type="password"
                          placeholder="Confirm Password"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Phone Number */}
                  <Row>
                    <Col md="12">
                      <Form.Group>
                        <label>Phone Number</label>
                        <Form.Control
                          value={vendorData.phoneNumber}
                          onChange={handleChange}
                          name="phoneNumber"
                          type="text"
                          placeholder="Phone Number"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Address */}
                  <Row>
                    <Col md="12">
                      <Form.Group>
                        <label>Address</label>
                        <Form.Control
                          value={vendorData.address}
                          onChange={handleChange}
                          name="address"
                          type="text"
                          placeholder="Address"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Category */}
                  <Row>
                    <Col md="12">
                      <Form.Group>
                        <label>Category</label>
                        <Form.Control
                          value={vendorData.category}
                          onChange={handleChange}
                          name="category"
                          type="text"
                          placeholder="Category"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Approval Status */}
                  <Row>
                    <Col md="12">
                      <Form.Group>
                        <label>Approval Status</label>
                        <Form.Control
                          as="select"
                          value={vendorData.approvalStatus ? 'Approved' : 'Not Approved'}
                          onChange={handleApprovalChange}
                          name="approvalStatus"
                        >
                          <option value="Not Approved">Not Approved</option>
                          <option value="Approved">Approved</option>
                        </Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>
  
                  {/* Create Vendor Button */}
                  <Button
                    className="btn-fill pull-right"
                    type="submit"
                    variant="info"
                  >
                    Create Vendor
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

export default CreateVendor;
