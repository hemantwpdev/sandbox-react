import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { getProductDetails } from "../Api/ProductsApi";
import { useCart } from "../context/CartContext";
import { BsCartPlusFill, BsCheckCircleFill, BsExclamationTriangleFill } from "react-icons/bs";
import Spinner from "react-bootstrap/Spinner";

import {
    Container,
    Row,
    Col,
    Card,
    Badge,
    Stack,
    Button,
    Alert,
    Form,
    Carousel
} from "react-bootstrap";
import {
    BsStarFill,
    BsCurrencyDollar,
    BsBoxSeam,
    BsArrowLeft,
    BsTruck,
    BsShieldCheck,
    BsArrowRepeat,
    BsTagFill,
    BsArrowsAngleContract
} from "react-icons/bs";
import { FaWeightHanging } from "react-icons/fa";

const ProductDetails = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    /* --------------------------------
     * READ QUERY PARAMS (FOR BACK)
     * -------------------------------- */
    const page = searchParams.get("page") || 1;
    const category = searchParams.get("category") || "";
    const order = searchParams.get('order') || "";

    /* --------------------------------
     * STATE
     * -------------------------------- */
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    /* --------------------------------
     * FETCH PRODUCT
     * -------------------------------- */
    const fetchProduct = async () => {
        setIsLoading(true);
        try {
            const response = await getProductDetails(id);
            setProduct(response.data);
        } catch (error) {
            console.error("Error fetching product:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddToCart = async (quantity) => {

        setIsAdding(true);
        setSuccessMsg("");
        setErrorMsg("");

        try {
            // Simulate async operation (UX)
            await new Promise(resolve => setTimeout(resolve, 600));

            if (!product?.id) {
                throw new Error("Product not found");
            }

            addToCart(product.id, quantity);

            setSuccessMsg("Product added to cart successfully!");
        } catch (error) {
            console.error(error);
            setErrorMsg(
                error?.message || "Something went wrong while adding to cart"
            );
        } finally {
            setIsAdding(false);
        }
    };


    useEffect(() => {
        fetchProduct();
    }, [id]);

    useEffect(() => {
        if (successMsg || errorMsg) {
            const timer = setTimeout(() => {
                setSuccessMsg("");
                setErrorMsg("");
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [successMsg, errorMsg]);

    if (isLoading) {
        return (
            <Container className="mt-5">
                <Alert variant="info">Fetching product details...</Alert>
            </Container>
        );
    }

    if (!product) return null;

    /* --------------------------------
     * BACK URL
     * -------------------------------- */
    const backUrl = `/products?page=${page}${category ? `&category=${category}` : ""}${order ? `&order=${order}` : ""}`;

    return (
        <Container className="mt-5 mb-5">
            {/* BACK BUTTON */}
            <Row className="mb-3">
                <Col>
                    <Link to={backUrl} className="btn btn-dark btn-sm">
                        <BsArrowLeft /> Back
                    </Link>
                </Col>
            </Row>

            <Row>
                {/* LEFT: IMAGE */}
                <Col md={6}>
                    <Card className="shadow-sm">
                        <Carousel variant="dark">
                            {(product.images?.length
                                ? product.images
                                : [product.thumbnail]
                            ).map((img, index) => (
                                <Carousel.Item key={index}>
                                    <img
                                        src={img}
                                        className="d-block w-100"
                                        style={{
                                            height: 400,
                                            objectFit: "cover"
                                        }}
                                        alt={`Product image ${index + 1}`}
                                    />
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </Card>
                </Col>

                {/* RIGHT: INFO */}
                <Col md={6}>
                    <Card className="shadow-sm">
                        <Card.Body>
                            <Card.Title className="fs-3">
                                {product.title}
                            </Card.Title>

                            <p className="text-muted">{product.description}</p>

                            <Stack direction="horizontal" gap={2} className="mb-3">
                                <Badge bg="primary">
                                    <BsTagFill /> {product.category}
                                </Badge>
                                <Badge bg="warning" text="dark">
                                    <BsStarFill /> {product.rating}
                                </Badge>
                                <Badge
                                    bg={
                                        product.availabilityStatus === "In Stock"
                                            ? "success"
                                            : "danger"
                                    }
                                >
                                    {product.availabilityStatus}
                                </Badge>
                            </Stack>

                            <h4 className="text-success">
                                <BsCurrencyDollar /> {product.price}
                                <small className="text-muted ms-2">
                                    ({product.discountPercentage}% off)
                                </small>
                            </h4>

                            <Stack gap={2} className="mt-3 text-muted">
                                <div><BsBoxSeam /> Stock: {product.stock}</div>
                                <div><FaWeightHanging /> Weight: {product.weight} kg</div>
                                <div><BsArrowsAngleContract /> Dimensions: {product.dimensions.width} ×{" "}
                                    {product.dimensions.height} ×{" "}
                                    {product.dimensions.depth} cm
                                </div>
                            </Stack>

                            {/* ADD TO CART */}
                            {
                                product.stock ? (
                                    <>
                                        <hr />
                                        <Stack direction="horizontal" gap={3}>
                                            <Form.Control
                                                type="number"
                                                min={1}
                                                max={product.stock}
                                                value={quantity}
                                                onChange={(e) =>
                                                    setQuantity(Math.max(1, Number(e.target.value)))
                                                }
                                                style={{ width: 100 }}
                                            />
                                            <Button
                                                variant="dark"
                                                className="w-100"
                                                disabled={isAdding}
                                                onClick={() => { handleAddToCart(quantity) }}
                                            >
                                                {isAdding ? (
                                                    <>
                                                        <Spinner animation="border" size="sm" className="me-2" />
                                                        Adding...
                                                    </>
                                                ) : (
                                                    <>
                                                        <BsCartPlusFill className="me-2" />
                                                        Add to Cart
                                                    </>
                                                )}
                                            </Button>
                                        </Stack>
                                        <div>
                                            {successMsg && (
                                                <Alert variant="success" className="mt-3">
                                                    <BsCheckCircleFill className="me-2" />
                                                    {successMsg}
                                                </Alert>
                                            )}
                                            {errorMsg && (
                                                <Alert variant="danger" className="mt-3">
                                                    <BsExclamationTriangleFill className="me-2" />
                                                    {errorMsg}
                                                </Alert>
                                            )}
                                        </div>
                                    </>
                                ) : ('')
                            }
                            <hr />

                            <Stack gap={2} className="text-muted">
                                <div><BsTruck /> {product.shippingInformation}</div>
                                <div><BsShieldCheck /> {product.warrantyInformation}</div>
                                <div><BsArrowRepeat /> {product.returnPolicy}</div>
                            </Stack>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* REVIEWS */}
            <Row className="mt-5">
                <Col>
                    <h4 className="mb-3">Customer Reviews</h4>

                    {product.reviews.length ? (
                        product.reviews.map((review, index) => (
                            <Card key={index} className="mb-3 shadow-sm">
                                <Card.Body>
                                    <Stack direction="horizontal" gap={2}>
                                        <Badge bg="warning" text="dark">
                                            <BsStarFill /> {review.rating}
                                        </Badge>
                                        <strong>{review.reviewerName}</strong>
                                    </Stack>

                                    <p className="mt-2 mb-1">
                                        {review.comment}
                                    </p>

                                    <small className="text-muted">
                                        {new Date(review.date).toLocaleDateString()}
                                    </small>
                                </Card.Body>
                            </Card>
                        ))
                    ) : (
                        <Alert variant="info">No reviews available</Alert>
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default ProductDetails;
