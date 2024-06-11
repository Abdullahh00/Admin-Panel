import React, { useState, useEffect } from "react";
import { useLocation, useHistory } from "react-router-dom";
import axios from "axios";
import {
  Button,
  Card,
  Form,
  Container,
  Row,
  Col,
  FormGroup,
  FormLabel,
  FormControl
} from "react-bootstrap";
//import { faTimes } from '@fortawesome/free-solid-svg-icons';

function EditBooking() {
  const location = useLocation();
  const history = useHistory();
  const [bookingDetails, setBookingDetails] = useState({
    // Initialize with a template if the object is not yet loaded
    id: "",
    city: "",
    address: "",
    date: "",
    time: "",
    type: "",
    status: "",
    First_name: "",
    Last_name: "",
    phone_number: "",
    name: "",
    hourlyrate: ""
  });
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Assuming the booking details are passed via location.state
    if (location.state && location.state.user) {
      setBookingDetails(location.state.user);
      fetchProducts(bookingDetails.id);
    }
  }, [location.state,bookingDetails.id]);

  const fetchProducts = async (bookingId) => {
    try {
      const response = await axios.get(`http://localhost:3001/hazirjanab/getProductsByBooking/${bookingId}`);
      setProducts(response.data);

      
    } catch (error) {
      console.error("Error fetching associated products:", error);
    }
  };

  const handleBookingUpdate = async (e) => {
    e.preventDefault();
  
    try {
      await axios.put(`http://localhost:3001/hazirjanab/updateBooking/${bookingDetails.id}`, {
        ...bookingDetails,
        products: products, // Include the updated products in your request
      });
  
      alert('Booking and products updated successfully.');
      history.push('/admin/Bookings'); 
    } catch (error) {
      console.error("Error updating booking and products:", error);
      alert('Failed to update booking and products.');
    }
  };
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
  };

  function convertDateToISO(dateStr) {
    if (!dateStr) {
      // Handle undefined or null date strings
      return '';
    }
    
    // Check if the date is already in ISO format (yyyy-mm-dd)
    const isoFormatRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (isoFormatRegex.test(dateStr)) {
      // Date is already in ISO format, no conversion needed
      return dateStr;
    }
    
    const parts = dateStr.split("/");
    if (parts.length !== 3) {
      // Handle date strings that don't match the expected dd/mm/yyyy format
      console.error("Invalid date format:", dateStr);
      return '';
    }
    
    // Convert dd/mm/yyyy to yyyy-mm-dd
    return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
  }
  const handleQuantityChange = (e, index) => {
    const newProducts = [...products];
    newProducts[index].quantity = e.target.value;
    setProducts(newProducts);
  };
  
  const handleRemoveProduct = (index) => {
    const newProducts = [...products];
    newProducts.splice(index, 1);
    setProducts(newProducts);
  };
  

  return (
    <Container fluid>
      <Row>
        <Col md="12">
          <Card>
            <Card.Header>
              <Card.Title as="h4">Edit Booking Details</Card.Title>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleBookingUpdate}>
                <Row>
                  <Col md="6">
                    <FormGroup>
                      <FormLabel>Booking ID</FormLabel>
                      <FormControl plaintext readOnly defaultValue={bookingDetails.id} />
                    </FormGroup>
                  </Col>
                  <Col md="6">
                    <FormGroup>
                      <FormLabel>Date</FormLabel>
                      <FormControl
                        type="date"
                        name="date"
                        value={convertDateToISO(bookingDetails.date) || ''}
                        onChange={handleChange}
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md="6">
                    <FormGroup>
                      <FormLabel>Address</FormLabel>
                      <FormControl
                        type="text"
                        name="address"
                        value={bookingDetails.address || ''}
                        onChange={handleChange}
                      />
                    </FormGroup>
                  </Col>
                  <Col md="6">
                    <FormGroup>
                      <FormLabel>Status</FormLabel>
                      <FormControl as="select" name="status" value={bookingDetails.status} onChange={handleChange}>
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="In-progress">In-progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Rejected">Rejected</option>
                      </FormControl>
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md="12">
                    <h3>Booking Information</h3>
                    <p><strong>Customer Name:</strong> {`${bookingDetails.First_name} ${bookingDetails.Last_name}`}</p>
                    <p><strong>Phone Number:</strong> {bookingDetails.phone_number}</p>
                    <p><strong>Service:</strong> {bookingDetails.name}</p>
                    <p><strong>Hourly Rate:</strong> Rs {bookingDetails.hourlyrate}</p>
                    <p><strong>City:</strong> {bookingDetails.city}</p>
                    <p><strong>Booking Type:</strong> {bookingDetails.type}</p>
                  </Col>
                </Row>
                <Button type="submit" variant="info">Update Booking</Button>
              </Form>
  
              <h4 className="mt-4">Associated Products</h4>
              <Row>
              {products.map((product, index) => (
  <Col key={index} sm={12} md={6} lg={4}>
   <Card className="mb-3" style={{ backgroundColor: '#DDDBDA', position: 'relative' }}>
  <div
    style={{
      position: 'absolute',
      top: '0',
      right: '0',
      padding: '10px',
      cursor: 'pointer',
      color: 'red',
      zIndex: 1, // Ensure the icon is clickable by raising it above other elements
    }}
    onClick={() => {
      if (window.confirm('Are you sure you want to remove this product?')) {
        handleRemoveProduct(index);
      }
    }}
  >
    <i className="fas fa-times"></i>
  </div>
  <Card.Body>
    <Card.Title>
      <b>Name:</b> {product.name}
    </Card.Title>
    <Card.Text>
      <b>Price:</b> Rs {product.price}
    </Card.Text>
    <FormGroup>
      <FormLabel>
        <b>Quantity:</b>
      </FormLabel>
      <FormControl
        type="number"
        value={product.quantity}
        onChange={(e) => handleQuantityChange(e, index)}
      />
    </FormGroup>
  </Card.Body>
</Card>


  </Col>
))}

              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
  
}

export default EditBooking;