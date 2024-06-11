import React, { useEffect, useState } from 'react';
import ChartistGraph from 'react-chartist';
import { Card, Container, Row, Col } from 'react-bootstrap';
import { Bar } from 'react-chartjs-2';

function Dashboard() {
  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 0,
    totalVendors: 0,
    totalSales: 0,
    completedBookingsCount: 0,
  });
  const [bookingsData, setBookingsData] = useState({
    labels: [],
    datasets: []
  });
  

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsPromises = [
          fetch('http://localhost:3001/hazirjanab/totalusers').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/totalvendors').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/totalsales').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/completedBookingsCount').then(res => res.json()),
        ];

        const [
          totalUsersResponse,
          totalVendorsResponse,
          totalSalesResponse,
          completedBookingsCountResponse,
        ] = await Promise.all(statsPromises);

        setDashboardStats({
          totalUsers: totalUsersResponse.totalUsers,
          totalVendors: totalVendorsResponse.totalVendors,
          totalSales: totalSalesResponse.totalSales,
          completedBookingsCount: completedBookingsCountResponse.completedBookingsCount,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    const fetchBookingsByCategoryAndStatus = async () => {
        const response = await fetch('http://localhost:3001/bookingsByCategoryAndStatus');
        const data = await response.json();
  
        // Process the data to fit into the Bar chart format
        const categories = [...new Set(data.map(item => item.category))];
        const statuses = [...new Set(data.map(item => item.status))];
  
        const datasets = statuses.map(status => ({
          label: status,
          data: categories.map(category => {
            const item = data.find(d => d.category === category && d.status === status);
            return item ? item.totalBookings : 0;
          }),
          // Add more colors as needed
          backgroundColor: statuses.map((_, index) => ['#FF6384', '#36A2EB', '#FFCE56', '#cc65fe'][index % 4]),
        }));
  
        setBookingsData({
          labels: categories,
          datasets: datasets
        });
      };

    fetchStats();
    fetchBookingsByCategoryAndStatus();
  }, []);
  

  return (
    <>
      <Container fluid>
        <Row>
          <Col lg="3" sm="6">
            <Card className="card-stats">
              <Card.Body>
                <Row>
                  <Col xs="5">
                    <div className="icon-big text-center icon-warning">
                      {/* Dollar sign icon for Total Sales */}
                      <i className="nc-icon nc-money-coins text-warning"></i>
                    </div>
                  </Col>
                  <Col xs="7">
                    <div className="numbers">
                      <p className="card-category">Total Sales</p>
                      <Card.Title as="h4">Rs {dashboardStats.totalSales}</Card.Title>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
              <Card.Footer>
                <hr></hr>
                <div className="stats">
                  <i className="fas fa-redo mr-1"></i>
                  Update Now
                </div>
              </Card.Footer>
            </Card>
          </Col>
          <Col lg="3" sm="6">
            <Card className="card-stats">
              <Card.Body>
                <Row>
                  <Col xs="5">
                    <div className="icon-big text-center icon-warning">
                      {/* Users icon for Total Users */}
                      <i className="nc-icon nc-single-02 text-success"></i>
                    </div>
                  </Col>
                  <Col xs="7">
                    <div className="numbers">
                      <p className="card-category">Total Users</p>
                      <Card.Title as="h4">{dashboardStats.totalUsers}</Card.Title>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
              <Card.Footer>
                <hr></hr>
                <div className="stats">
                  <i className="far fa-calendar-alt mr-1"></i>
                  Last day
                </div>
              </Card.Footer>
            </Card>
          </Col>
          <Col lg="3" sm="6">
            <Card className="card-stats">
              <Card.Body>
                <Row>
                  <Col xs="5">
                    <div className="icon-big text-center icon-warning">
                      {/* Shop icon for Total Vendors */}
                      <i className="nc-icon nc-single-02 text-success"></i>
                    </div>
                  </Col>
                  <Col xs="7">
                    <div className="numbers">
                      <p className="card-category">Total Vendors</p>
                      <Card.Title as="h4">{dashboardStats.totalVendors}</Card.Title>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
              <Card.Footer>
                <hr></hr>
                <div className="stats">
                  <i className="far fa-clock-o mr-1"></i>
                  In the last hour
                </div>
              </Card.Footer>
            </Card>
          </Col>
          <Col lg="3" sm="6">
            <Card className="card-stats">
              <Card.Body>
                <Row>
                <Col xs="5">
                    <div className="icon-big text-center icon-warning">
                      {/* Calendar check icon for Completed Bookings */}
                      <i className="far fa-calendar-alt mr-1"></i>
                      
                    </div>
                  </Col>
                  <Col xs="7">
                    <div className="numbers">
                      <p className="card-category">Completed Bookings</p>
                      <Card.Title as="h4">{dashboardStats.completedBookingsCount}</Card.Title>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
              <Card.Footer>
                <hr></hr>
                <div className="stats">
                  <i className="fas fa-redo mr-1"></i>
                  Update now
                </div>
              </Card.Footer>
            </Card>
          </Col>
        </Row>
        {/* You can add more rows and columns here for other types of information. */}
      </Container>
    </>
  );
}

export default Dashboard;

