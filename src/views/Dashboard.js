import React, { useEffect, useState } from 'react';
import { Pie, Line, Bar } from 'react-chartjs-2';
import { Card, Container, Row, Col } from 'react-bootstrap';
import 'chart.js/auto'; // Ensures Chart.js components are auto-registered
import 'chartjs-adapter-moment';

function Dashboard() {
  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 0,
    totalVendors: 0,
    totalSales: 0,
    completedBookingsCount: 0,
    bookingsByCategory: [],
    ongoingbookingsByCategory: [],
    totalBookings: 0,
    ongoingBookings: 0,
  });
  const [bookingsData, setBookingsData] = useState({
    labels: [],
    datasets: []
  });

  const [bookingsOverTime, setBookingsOverTime] = useState({
    labels: [],
    datasets: [
      {
        label: 'Bookings Over Time',
        data: [],
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
        fill: false,
      },
    ],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsPromises = [
          fetch('http://localhost:3001/hazirjanab/totalusers').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/totalvendors').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/totalsales').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/completedBookingsCount').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/bookingStats').then(res => res.json()),
          fetch('http://localhost:3001/hazirjanab/OngoingbookingStats').then(res => res.json()),
          
        ];

        const [
          totalUsersResponse,
          totalVendorsResponse,
          totalSalesResponse,
          completedBookingsCountResponse,
          bookingStatsResponse,
          ongoingbookingStatsResponse,
        ] = await Promise.all(statsPromises);

        setDashboardStats({
          totalUsers: totalUsersResponse.totalUsers,
          totalVendors: totalVendorsResponse.totalVendors,
          totalSales: totalSalesResponse.totalSales,
          completedBookingsCount: completedBookingsCountResponse.completedBookingsCount,
          bookingsByCategory: bookingStatsResponse.bookingsByCategory,
          ongoingbookingsByCategory: ongoingbookingStatsResponse.bookingsByCategory,
          totalBookings: bookingStatsResponse.totalBookings,
          ongoingBookings: ongoingbookingStatsResponse.totalBookings,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    const fetchBookingsOverTime = async () => {
      const response = await fetch('http://localhost:3001/hazirjanab/bookingsOverTime');
      const data = await response.json();
      setBookingsOverTime({
        labels: data.map(entry => entry.day),
        datasets: [
          {
            ...bookingsOverTime.datasets[0],
            data: data.map(entry => entry.totalBookings),
          },
        ],
      });
    };


    const fetchBookingsByCategoryAndStatus = async () => {
      const response = await fetch('http://localhost:3001/hazirjanab/bookingsByCategoryAndStatus');
      const data = await response.json();
    
      // Define a list of more colors for differentiation
      const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#cc65fe', '#ff6348', '#4BC0C0', '#9966FF', '#FF9F40', '#36A2EB', '#FF6384'];
    
      const categories = [...new Set(data.map(item => item.category))];
      const statuses = [...new Set(data.map(item => item.status))];
    
      const datasets = statuses.map((status, index) => ({
        label: status,
        data: categories.map(category => {
          const item = data.find(d => d.category === category && d.status === status);
          return item ? item.totalBookings : 0;
        }),
        backgroundColor: colors[index % colors.length],
      }));
    
      setBookingsData({
        labels: categories,
        datasets: datasets
      });
    };


    fetchStats();
    fetchBookingsOverTime();
    fetchBookingsByCategoryAndStatus();
  }, []);

  // Pie chart setup
  const pieData = {
    labels: dashboardStats.bookingsByCategory.map(category => category.category),
    datasets: [{
      data: dashboardStats.bookingsByCategory.map(category => category.totalBookings),
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#cc65fe',
        '#ff6348',
      ],
      hoverBackgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#cc65fe',
        '#ff6348',
      ],
    }],
  };
  const pieData_ongoingbookings = {
    labels: dashboardStats.ongoingbookingsByCategory.map(category => category.category),
    datasets: [{
      data: dashboardStats.ongoingbookingsByCategory.map(category => category.totalBookings),
      backgroundColor: [
        '#D35400', 
        '#C0392B', 
        '#F39C12', 
        '#E74C3C', 
        '#CD6155', 
    ],
      hoverBackgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#cc65fe',
        '#ff6348',
      ],
    }],
  };
  const pieOptions2 = {
    plugins: {
      legend: {
        display: true,
        position: 'right',
      },
      title: {
        display: true,
        text: `Ongoing Bookings: ${dashboardStats.ongoingBookings}`,
        position: 'top',
        font: {
          size: 16,
        },
      },
    },
  };
  // Pie chart options
  const pieOptions = {
    plugins: {
      legend: {
        display: true,
        position: 'right',
      },
      title: {
        display: true,
        text: `Total Bookings: ${dashboardStats.totalBookings}`,
        position: 'top',
        font: {
          size: 16,
        },
      },
    },
  };

  // Line chart options
  const lineOptions = {
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'day',
        },
      },
    },
    plugins: {
      legend: {
        display: true,
      },
    },
  };

  const barChartOptions = {
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Categories'
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Total Bookings'
        },
        ticks: {
          // Use a callback function to return only whole numbers
          callback: function(value) {
            if (value % 1 === 0) {
              return value;
            }
          },
          // Another approach: enforce the step size to be 1 for whole numbers
          //stepSize: 1
        }
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    },
    responsive: true,
  };


  return (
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
                
                  Till Today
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
                  {/* <i className="far fa-calendar-alt mr-1"></i> */}
                  Updated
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
                  {/* <i className="far fa-clock-o mr-1"></i> */}
                  Updated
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
                <i className="fas fa-check" style={{ color: 'green' }}></i>

                  
                </div>
              </Card.Footer>
            </Card>
          </Col>
        </Row>
      <Row>
        <Col lg="5">
          <Card className="card-stats">
            <Card.Body>
              <Pie data={pieData} options={pieOptions} />
            </Card.Body>
          </Card>
        </Col>
        {/* <Col lg="6">
          <Card className="card-stats">
            <Card.Body>
              <Pie data={pieData_ongoingbookings} options={pieOptions2} />
            </Card.Body>
          </Card>
        </Col> */}
        {/* Place additional columns or cards here */}
     
          <Col lg="7">
            <Card>
              <Card.Body>
                <h4 className="card-title">Bookings by Category and Status</h4>
                <Bar data={bookingsData} options={barChartOptions} />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      <Row>
        <Col lg="12">
      <Card className="card-stats">
      <Card.Body>
              <Line data={bookingsOverTime} options={lineOptions} />
            </Card.Body>
          </Card>
          </Col>
      </Row>
    </Container>
  );
}

export default Dashboard;
