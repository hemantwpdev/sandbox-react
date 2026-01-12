import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Badge,
    Stack
} from "react-bootstrap";
import {
    BsCartCheck,
    BsStarFill,
    BsPeopleFill,
    BsTruck,
    BsShieldLock,
    BsChatDots,
    BsClockHistory
} from "react-icons/bs";
import { Link } from "react-router-dom";


const Home = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="bg-dark text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="fw-bold mb-3">
                Discover Products & Recipes
              </h1>
              <p className="text-muted">
                Shop smarter, cook better. Explore thousands of products
                and delicious recipes in one place.
              </p>

              <Stack direction="horizontal" gap={3}>
                <Button variant="warning" as={Link} to="/products">Shop Now</Button>
                <Button variant="outline-light" as={Link} to="/recipes">Explore Recipes</Button>
              </Stack>
            </Col>

            <Col md={6} className="text-center">
              <img
                src="https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"
                alt="Hero"
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="py-5">
        <Container>
          <h2 className="mb-4 fw-bold">Featured Products</h2>

          <Row>
            {[1, 2, 3, 4].map((item) => (
              <Col md={3} key={item} className="mb-4">
                <Card className="h-100 shadow-sm">
                  <Card.Img
                    variant="top"
                    src="https://cdn.dummyjson.com/product-images/2/thumbnail.jpg"
                    style={{ height: 180, objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title>Smart Product</Card.Title>

                    <Badge bg="warning" text="dark">
                      <BsStarFill /> 4.5
                    </Badge>

                    <p className="mt-2 text-muted">$199.99</p>
                  </Card.Body>

                  <Card.Footer className="bg-white">
                    <Button variant="dark" size="sm" className="w-100">
                      <BsCartCheck /> Add to Cart
                    </Button>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ================= POPULAR RECIPES ================= */}
      <section className="bg-light py-5">
        <Container>
          <h2 className="mb-4 fw-bold">Popular Recipes</h2>

          <Row>
            {[1, 2, 3].map((item) => (
              <Col md={4} key={item} className="mb-4">
                <Card className="h-100 shadow-sm">
                  <Card.Img
                    variant="top"
                    src="https://cdn.dummyjson.com/recipe-images/1.webp"
                    style={{ height: 200, objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title>Delicious Pizza</Card.Title>

                    <Stack direction="horizontal" gap={2}>
                      <Badge bg="info">Dinner</Badge>
                      <Badge bg="success">Easy</Badge>
                    </Stack>

                    <p className="mt-2 text-muted">
                      Ready in 30 mins
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-5">
        <Container>
          <h2 className="mb-4 fw-bold text-center">
            Why Choose Us?
          </h2>

          <Row className="text-center">
            <Col md={3}>
              <BsTruck size={40} className="mb-2 text-primary" />
              <h5>Fast Delivery</h5>
              <p className="text-muted">Quick & reliable shipping</p>
            </Col>

            <Col md={3}>
              <BsShieldLock size={40} className="mb-2 text-success" />
              <h5>Secure Payment</h5>
              <p className="text-muted">100% protected checkout</p>
            </Col>

            <Col md={3}>
              <BsPeopleFill size={40} className="mb-2 text-warning" />
              <h5>Trusted Users</h5>
              <p className="text-muted">10k+ happy customers</p>
            </Col>

            <Col md={3}>
              <BsChatDots size={40} className="mb-2 text-danger" />
              <h5>24/7 Support</h5>
              <p className="text-muted">We’re always here to help</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="bg-dark text-white py-5">
        <Container>
          <Row className="text-center">
            <Col md={3}>
              <h2>10K+</h2>
              <p style={{color:'#fff'}}>Users</p>
            </Col>

            <Col md={3}>
              <h2>500+</h2>
              <p style={{color:'#fff'}}>Products</p>
            </Col>

            <Col md={3}>
              <h2>200+</h2>
              <p style={{color:'#fff'}}>Recipes</p>
            </Col>

            <Col md={3}>
              <h2>4.8★</h2>
              <p style={{color:'#fff'}}>Average Rating</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-5">
        <Container className="text-center">
          <h2 className="fw-bold mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-muted mb-4">
            Join thousands of users shopping smarter today.
          </p>

          <Button variant="dark" size="lg">
            Get Started
          </Button>
        </Container>
      </section>
    </>
  );
};

export default Home;
