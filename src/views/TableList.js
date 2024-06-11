import React, { useEffect, useState } from "react";
import axios from 'axios';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { useHistory } from 'react-router-dom';

// react-bootstrap components
import {
  Button,
  Card,
  Table,
  Container,
  Row,
  Col,
} from "react-bootstrap";

function TableList() {
  const history = useHistory();
  const [entities, setEntities] = useState([]);
  const [entityType, setEntityType] = useState('customers'); // "customers" or "vendors"

  function fetchEntities() {
    const url = entityType === 'customers' ?
      'http://localhost:3001/hazirjanab/getusers' :
      'http://localhost:3001/hazirjanab/getvendors'; // Replace with actual vendor fetch URL
    axios.get(url)
      .then(response => {
        setEntities(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }
  
  useEffect(() => {
    fetchEntities();
  }, [entityType]);

  function handleEditClick(entity) {
    const path = entityType === 'customers' ? '/admin/user' : '/admin/editvendor';
    history.push({
      pathname: path,
      state: { entity: entity } // Pass user/vendor object in state
    });
  }
  
  function handleDeleteClick(entityId) {
    const url = entityType === 'customers' ?
      `http://localhost:3001/hazirjanab/deleteuser/${entityId}` :
      `http://localhost:3001/hazirjanab/deletevendor/${entityId}`; // Replace with actual vendor delete URL

    axios.delete(url)
      .then(response => {
        console.log(entityType + " deleted successfully:", response.data);
        fetchEntities();
      })
      .catch(error => {
        console.error("Error deleting " + entityType + ":", error);
      });
  }

  function handleCreateNewEntity() {
    const path = entityType === 'customers' ? '/admin/createuser' : '/admin/createvendor';
    history.push({ pathname: path });
  }

  function handleCustomersButtonClick() {
    setEntityType('customers');
  }

  function handleVendorsButtonClick() {
    setEntityType('vendors');
  }

  return (
    <>
      <Container fluid>
        <Row>
          <Col md="12">
            <Card className="card-plain table-plain-bg">
              <Card.Header>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ marginBottom: '10px' }}>
                    <Button
                      className="btn-fill"
                      variant="info"
                      style={{ marginRight: '10px' }}
                      onClick={handleCustomersButtonClick}
                    >
                      Customers
                    </Button>
                    <Button
                      className="btn-fill"
                      variant="info"
                      onClick={handleVendorsButtonClick}
                    >
                      Vendors
                    </Button>
                  </div>
                </div>
  
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Card.Title as="h4">Manage {entityType.charAt(0).toUpperCase() + entityType.slice(1)}</Card.Title>
                  <Button variant="primary" onClick={handleCreateNewEntity}>
                    <FaPlus /> Create New {entityType === 'customers' ? 'User' : 'Vendor'}
                  </Button>
                </div>
              </Card.Header>
              <Card.Body className="table-full-width table-responsive px-0">
                <Table className="table-hover">
                  <thead>
                    <tr>
                      <th className="border-0">ID</th>
                      <th className="border-0">Name</th>
                      {entityType === 'customers' ? (
                        <>
                          <th className="border-0">Email</th>
                        </>
                      ) : (
                        <>
                          <th className="border-0">Phone</th>
                          <th className="border-0">Total Rating</th>
                          <th className="border-0">Category</th>
                        </>
                      )}
                      <th className="border-0">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entities.map((entity) => (
                      <tr key={entity.id}>
                        <td>{entity.id}</td>
                        
                        {entityType === 'customers' ? (
                          <>
                            <td>{entity.First_name} {entity.Last_name}</td>
                            <td>{entity.Email}</td>
                            <td>{entity.phone_number}</td>
                          </>
                        ) : (
                          <>
                            <td>{entity.first_name} {entity.last_name}</td>
                            <td>{entity.phone_number}</td>
                            <td>{entity.total_rating}</td>
                            <td>{entity.category}</td>
                          </>
                        )}
                        <td>
                          <FaEdit
                            className="edit-icon"
                            style={{ color: 'green', cursor: 'pointer' }}
                            onClick={() => handleEditClick(entity)}
                          />
                          <FaTrash
                            className="delete-icon"
                            style={{ color: 'red', cursor: 'pointer', marginLeft: '10px' }}
                            onClick={() => handleDeleteClick(entity.id)}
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

export default TableList;
