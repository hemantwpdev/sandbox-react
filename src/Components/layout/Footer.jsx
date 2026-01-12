import { Container, Row, Col, Stack, Nav, Navbar } from "react-bootstrap";
import {
  BsFacebook,
  BsInstagram,
  BsTwitterX,
  BsLinkedin,
  BsEnvelope,
  BsGeoAlt,
  BsTelephone
} from "react-icons/bs";
import { Link } from "react-router-dom";
import SiteLogoImage from '../../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5">
      <Container>
        <Row className="mb-4">
          {/* ================= BRAND ================= */}
          <Col md={4} className="mb-4">
            <img className='sitelogo' src={SiteLogoImage} />
            <p className=" text-white">
              Your one-stop destination for products, recipes,
              and everyday essentials.
            </p>

            <Stack direction="horizontal" gap={3}>
              <a href="#" className="text-light fs-5">
                <BsFacebook />
              </a>
              <a href="#" className="text-light fs-5">
                <BsInstagram />
              </a>
              <a href="#" className="text-light fs-5">
                <BsTwitterX />
              </a>
              <a href="#" className="text-light fs-5">
                <BsLinkedin />
              </a>
            </Stack>
          </Col>

          {/* ================= QUICK LINKS ================= */}
          <Col md={2} className="mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><Nav.Link as={Link} to="/">Home</Nav.Link></li>
              <li><Nav.Link as={Link} to="/products">Products</Nav.Link></li>
              <li><Nav.Link as={Link} to="/recipes" className="text-white text-decoration-none">Recipes</Nav.Link></li>
            </ul>
          </Col>

          {/* ================= SUPPORT ================= */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Help Center</a></li>
              <li><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
              <li><a href="#" className="text-white text-decoration-none">Terms & Conditions</a></li>
              <li><a href="#" className="text-white text-decoration-none">FAQs</a></li>
            </ul>
          </Col>

          {/* ================= CONTACT ================= */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">Contact</h6>

            <p className=" mb-2">
              <BsGeoAlt className="me-2" />
              New York, USA
            </p>

            <p className=" mb-2">
              <BsTelephone className="me-2" />
              +1 234 567 890
            </p>

            <p className="">
              <BsEnvelope className="me-2" />
              support@dummystore.com
            </p>
          </Col>
        </Row>

        {/* ================= COPYRIGHT ================= */}
        <Row className="border-top pt-3">
          <Col className="text-center ">
            © {new Date().getFullYear()} DummyStore. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
