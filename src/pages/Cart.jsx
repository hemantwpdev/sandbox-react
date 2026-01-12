import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { getProductDetails } from "../Api/ProductsApi";
import {
  Container,
  Table,
  Button,
  Image,
  Alert,
  Row,
  Col,
  Nav,
  Placeholder
} from "react-bootstrap";
import { BsTrash } from "react-icons/bs";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const [products, setProducts] = useState([]);
  const [productsMap, setProductsMap] = useState({});

  useEffect(() => {
    const loadProducts = async () => {
      const requests = cartItems.map(item =>
        getProductDetails(item.productId)
      );

      const responses = await Promise.all(requests);
      setProducts(responses.map(res => res.data));

      const map = {};
      responses.forEach(res => {
        map[res.data.id] = res.data;
      });

      setProductsMap(map);
    };

    if (cartItems.length) loadProducts();
  }, [cartItems]);

  if (!cartItems.length) {
    return <Container className="mt-5">
      <Row>
        <Col><Alert variant="info">Your cart is empty</Alert></Col>
      </Row>
    </Container>
  }

  const getSubtotal = (item) => {
    const product = productsMap[item.productId];
    if (!product) return 0; // ⬅️ IMPORTANT
    return product.price * item.quantity;
  };

  const total = cartItems.reduce((total, item) => {
    return total + getSubtotal(item);
  }, 0);


  if (cartItems) {
    return (
      <Container className="mt-5">
        <Row>
          <Col>
            <h2 className="mb-4">Shopping Cart</h2>

            <Table responsive bordered>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th width="120">Qty</th>
                  <th />
                </tr>
              </thead>

              <tbody>
                {products.map(product => {
                  const item = cartItems.find(i => i.productId === product.id);
                  if (item) {
                    return (
                      <tr key={product.id}>
                        <td>
                          <Nav.Link as={Link} to={`/product/${product.id}`}>
                            <Image src={product.thumbnail} width={60} />{" "}
                            {product.title}
                          </Nav.Link>
                        </td>
                        <td>${product.price}</td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(product.id, Number(e.target.value))
                            }
                            className="form-control"
                          />
                        </td>
                        <td>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => removeFromCart(product.id)}
                          >
                            <BsTrash />
                          </Button>
                        </td>
                      </tr>
                    );
                  }
                })}
              </tbody>
            </Table>
          </Col>
        </Row>
        <Row>
          <Col>
            <h4 className="text-end">
              Total:
              {
                total == 0.00 ? (<><Placeholder animation="glow"><Placeholder xs={3} /></Placeholder></>) : (<><strong>${total.toFixed(2)}</strong></>)
              }
            </h4>
          </Col>
        </Row>
      </Container>
    );
  }
};

export default Cart;
