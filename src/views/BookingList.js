import React, { useEffect, useState } from "react";
import axios from 'axios';
import { FaEdit, FaTrash,FaPlus } from 'react-icons/fa';
import { useHistory } from 'react-router-dom';
import './App.css'



// react-bootstrap components
import {
  Badge,
  Button,
  Card,
  Navbar,
  Nav,
  Table,
  Container,
  Row,
  Col,
} from "react-bootstrap";




 

function Bookinglist() {

    
  const history = useHistory();
  const [users, setUsers] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  function fetchUsers() {
    axios.get('http://localhost:3001/hazirjanab/getbookings')
      .then(response => {
        setUsers(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }
  function getStatusColor(status) {
    switch (status) {
      case 'Completed':
        return 'green';
      case 'In-progress':
        return 'orange';
      case 'Rejected':
        return 'red';
      case 'Accepted':
        return 'blue';
      case 'Pending':
        return 'grey';
      default:
        return 'green'; 
    }
  }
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
  
  
  
  function fetchUsersbydate(date = "") {
    axios.get('http://localhost:3001/hazirjanab/getbookings')
      .then(response => {
        let data = response.data;
        if (date) {
          const formattedSelectedDate = convertDateToISO(date);
          data = data.filter(booking => convertDateToISO(booking.date) === formattedSelectedDate);
        }
        setUsers(data);
      })
      .catch(error => {
        console.log(error);
      });
  }
  
  
  
  useEffect(() => {
    fetchUsers();
  }, []);
  

  function handleEditClick(user) {
    history.push({
      pathname: '/admin/editbooking',
      state: { user: user } // Pass user object in state
    });
    // Logic to handle edit
    //console.log("Edit clicked for user:", userId);
  }
  
  function handleDeleteClick(userId) {
    axios.delete(`http://localhost:3001/hazirjanab/deletebooking/${userId}`)
      .then(response => {
        // Handle the response, such as updating the UI or showing a success message
        console.log("User deleted successfully:", response.data);
        // Optionally, refresh the users list to reflect the deletion
        fetchUsers();
      })
      .catch(error => {
        // Handle any errors here
        console.error("Error deleting user:", error);
      });
  }
  

  function handleCreateNewUser(userId) {
    // Logic to handle delete
    history.push({
      pathname: '/admin/createitem', // Pass user object in state
    });
  }
  function getTodaysDate() {
    const today = new Date();
    return today.toISOString().slice(0, 10);
  }
  


  
  return (
    
    <>
    
      <Container fluid>
        <Row>
          <Col md="12">
            <Card className="card-plain table-plain-bg">
            <Card.Header className="d-flex justify-content-between align-items-center">
            <h4 className="card-title">Manage Bookings</h4>
            <div className="filter-actions">
    <div className="date-filter-row mb-2">
        <input 
            type="date" 
            className="form-control date-input"
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)} 
        />
        <Button className="btn-filter mx-2" onClick={() => fetchUsersbydate(selectedDate)}>
            Filter by date
        </Button>
    </div>
    <div className="button-row">
        <Button className="btn-today mx-2" onClick={() => fetchUsersbydate(getTodaysDate())}>
            Today's Bookings
        </Button>
        <Button className="btn-all mx-2" onClick={() => fetchUsers()}>
            All Bookings
        </Button>
    </div>
</div>

          </Card.Header>
              <Card.Body className="table-full-width table-responsive px-0">
                <Table className="table-hover">
                  <thead>
                    <tr>
                      <th className="border-0">ID</th>
                      <th className="border-0">Customer Name</th>
                      <th className="border-0">Customer's Contact</th>
                      <th className="border-0">Booking Name</th>
                      <th className="border-0">Status</th>
                      <th className="border-0">Actions</th>
                      
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.First_name} {user.Last_name}  </td>
                        <td>{user.phone_number}</td>
                        <td>{user.name}</td>
                        <td style={{color: getStatusColor(user.status)}}>{user.status}</td>
                        <td>
                              <FaEdit
                                className="edit-icon"
                                style={{ color: 'green', cursor: 'pointer' }}
                                onClick={() => handleEditClick(user)}
                              />
                              <FaTrash
                                className="delete-icon"
                                style={{ color: 'red', cursor: 'pointer', marginLeft: '10px' }}
                                onClick={() => handleDeleteClick(user.id)}
                              />
                         </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Bookinglist;
