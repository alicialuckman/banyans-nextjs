'use client';

import Image from 'next/image';
import { Navbar, Nav, Container, Row, Col, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { 
  FaInstagram, 
  FaFacebook, 
  FaTwitter, 
  FaTiktok, 
  FaCaretDown 
} from 'react-icons/fa';

function TopMenu() {
  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand>
          <Image src="/wod-banyans-logo.png" alt="logo" width={220} height={80} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav" className="justify-content-end">
          <Nav>
            <Nav.Link><u>Home</u></Nav.Link>
            <Nav.Link>Banyans Menu</Nav.Link>
            <Nav.Link>Reservations</Nav.Link>
            <Nav.Link>Events</Nav.Link>
            <Nav.Link>Gift Cards</Nav.Link>
            <Nav.Link><FaInstagram /></Nav.Link>
            <Nav.Link><FaFacebook /></Nav.Link>
            <Nav.Link><FaTwitter /></Nav.Link>
            <Nav.Link><FaTiktok /></Nav.Link>
            <Button variant="light">
              English <FaCaretDown />
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

function CenterText() {
  return (
    <Row className="align-items-center justify-content-center text-center my-5" id="centerText">
      <Col xs={8}>
        <h1>GLOBALLY INSPIRED, LOCALLY</h1>
        <h1>SOURCED</h1>
        <h3>KAILUA&#x27;S CRAFT KITCHEN AND LOUNGE</h3>
        <h5>Live Music Fridays and Saturdays</h5>
      </Col>
    </Row>
  );
}

function BottomMenu() {
  return (
<footer id="bottomMenu" className="mt-auto py-4">
      <Container>
        <Row>
          <Col xs={12} md={3}>
            <h3>LOCATION</h3>
            <strong>KAILUA</strong><br />
            32 Malinu Ave,<br />
            Kailua, HI 96734<br />
            (808) 261-6733<br />
          </Col>

          <Col xs={12} md={6}>
            <h3>BUSINESS HOURS</h3>
            <Row>
              <Col>
                <strong>Mondays, Wednesdays, Thursdays</strong><br />
                OPEN 4pm - 10pm<br />
                Happy Hour 4pm - 6pm<br />
                Dinner 4pm - 9pm<br />
                <br />
                <strong>Fridays</strong><br />
                OPEN 4pm - 11pm<br />
                Happy Hour 4pm - 6pm<br />
                Dinner 4pm - 10pm<br />
              </Col>
              <Col>
                <strong>Saturdays</strong><br />
                OPEN 9am - 11pm<br />
                Brunch 9am - 1pm<br />
                Happy Hour 4pm - 6pm<br />
                Dinner 4pm - 10pm<br />
              </Col>
            </Row>
          </Col>

          <Col xs={12} md={3}>
            <h3>SUBSCRIBE</h3>
            <input type="text" placeholder="First Name" className="form-control mb-2" />
            <input type="text" placeholder="Last Name" className="form-control mb-2" />
            <input type="email" placeholder="Email Address" className="form-control mb-2" />
            <Button variant="light" className="mt-2 w-100">Sign Up</Button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <TopMenu />
      <CenterText />
      <BottomMenu />
    </div>
  );
}
