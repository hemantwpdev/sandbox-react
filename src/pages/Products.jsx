import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

import {
    Container,
    Row,
    Col,
    Card,
    Badge,
    Stack,
    Pagination,
    Alert,
    Form,
    Button
} from "react-bootstrap";
import {
    BsStarFill,
    BsTagFill,
    BsBoxSeam,
    BsPercent,
    BsCurrencyDollar
} from "react-icons/bs";
import {
    getProducts,
    getProductsCategories,
    getProductsByCategory
} from "../Api/ProductsApi";

const productsPerPage = 24;

const Products = () => {
    /* --------------------------------
     * URL PARAMS
     * -------------------------------- */
    const [searchParams, setSearchParams] = useSearchParams();

    const pageFromUrl = Number(searchParams.get("page")) || 1;
    const categoryFromUrl = searchParams.get("category") || "";
    const orderFromUrl = searchParams.get('order') || "";

    /* --------------------------------
     * STATE
     * -------------------------------- */
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
    const [totalProducts, setTotalProducts] = useState(0);
    const [currentPage, setCurrentPage] = useState(pageFromUrl);
    const [isLoading, setIsLoading] = useState(false);
    const [productsOrderBy, setProductsOrderBy] = useState(orderFromUrl);

    /* --------------------------------
     * SYNC URL → STATE
     * -------------------------------- */
    useEffect(() => {
        setCurrentPage(pageFromUrl);
        setSelectedCategory(categoryFromUrl);
        setProductsOrderBy(orderFromUrl);
    }, [pageFromUrl, categoryFromUrl, orderFromUrl]);

    /* --------------------------------
     * FETCH CATEGORIES
     * -------------------------------- */
    const fetchCategories = async () => {
        try {
            const response = await getProductsCategories();
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    /* --------------------------------
     * FETCH PRODUCTS
     * -------------------------------- */
    const fetchProducts = async (page, category, productsOrderBy) => {
        setIsLoading(true);
        try {
            const skip = (page - 1) * productsPerPage;

            let response;
            if (category) {
                response = await getProductsByCategory(category, productsPerPage, skip, productsOrderBy);
            } else {
                response = await getProducts(productsPerPage, skip, productsOrderBy);
            }

            setProducts(response.data.products);
            setTotalProducts(response.data.total);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setIsLoading(false);
        }
    };

    /* --------------------------------
     * INITIAL LOAD
     * -------------------------------- */
    useEffect(() => {
        fetchCategories();
    }, []);

    /* --------------------------------
     * FETCH + SYNC STATE → URL
     * -------------------------------- */
    useEffect(() => {
        fetchProducts(currentPage, selectedCategory, productsOrderBy);

        const params = {};
        if (currentPage > 1) params.page = currentPage;
        if (selectedCategory) params.category = selectedCategory;
        if (productsOrderBy) params.order = productsOrderBy;

        setSearchParams(params);
    }, [currentPage, selectedCategory, productsOrderBy, setSearchParams]);

    const totalPages = Math.ceil(totalProducts / productsPerPage);

    /* --------------------------------
     * CATEGORY CHANGE
     * -------------------------------- */
    const handleCategoryChange = (e) => {
        setSelectedCategory(e.target.value);
        setCurrentPage(1);
    };

    /* --------------------------------
     * RESET FILTER
     * -------------------------------- */
    const handleResetFilter = () => {
        setCurrentPage(1);
        setSelectedCategory('');
        setProductsOrderBy('');
        setSearchParams({});
    }

    return (
        <Container className="mt-5 mb-5">
            <h1 className="mb-4">Products</h1>

            {/* CATEGORY FILTER */}
            <Row className="mb-4">
                <Col md={4}>
                    <Form.Select
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                    >
                        <option value="">All Categories</option>
                        {categories.length > 1 && categories.map((cat, index) => (
                            <option key={index} value={cat.slug}>
                                {cat.name}
                            </option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={4}>
                    <Form.Select
                        value={productsOrderBy}
                        onChange={(e) => {
                            setProductsOrderBy(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="">Sort Products By Price</option>
                        <option value="asc">Asc</option>
                        <option value="desc">Desc</option>
                    </Form.Select>
                </Col>
                <Col md={4}>
                    {productsOrderBy || selectedCategory ? <Button variant="dark" onClick={handleResetFilter}>
                        Reset Filter
                    </Button> : ''

                    }
                </Col>
            </Row>

            {isLoading ? (
                <Alert variant="info">Fetching products...</Alert>
            ) : products.length ? (
                <>
                    <Row>
                        {products.map((product) => (
                            <Col xs={12} md={6} lg={4} key={product.id} className="mb-4">
                                <Card className="h-100 shadow-sm">
                                    <Card.Img
                                        src={product.thumbnail}
                                        style={{ height: 200, objectFit: "cover" }}
                                    />

                                    <Card.Body>
                                        <Card.Title>{product.title}</Card.Title>

                                        <Stack direction="horizontal" gap={2} className="mb-2">
                                            <Badge bg="primary">
                                                <BsTagFill /> {product.category}
                                            </Badge>
                                            <Badge bg="warning" text="dark">
                                                <BsStarFill /> {product.rating}
                                            </Badge>
                                        </Stack>

                                        <Stack gap={2} className="text-muted mt-3">
                                            <div>
                                                <BsCurrencyDollar /> ${product.price}
                                            </div>
                                            {product.discountPercentage && <div>
                                                <BsPercent /> Discount: {product.discountPercentage}%
                                            </div>}
                                            {product.brand && <div>
                                                <BsBoxSeam /> Brand: {product.brand}
                                            </div>}
                                        </Stack>
                                    </Card.Body>

                                    <Card.Footer className="bg-white">
                                        <Badge
                                            bg={
                                                product.availabilityStatus === "In Stock"
                                                    ? "success"
                                                    : "danger"
                                            }
                                        >
                                            {product.availabilityStatus}
                                        </Badge>
                                        <div className="mt-2">
                                            <Link
                                                to={`/product/${product.id}?page=${currentPage}&category=${selectedCategory}&order=${productsOrderBy}`} className="btn btn-dark btn-sm"
                                            > View Product
                                            </Link>
                                            
                                        </div>
                                    </Card.Footer>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {/* PAGINATION */}
                    <Pagination className="justify-content-center mt-4">
                        <Pagination.First
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(1)}
                        />
                        <Pagination.Prev
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage((p) => p - 1)}
                        />

                        {[...Array(totalPages)].map((_, i) => (
                            <Pagination.Item
                                key={i + 1}
                                active={i + 1 === currentPage}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </Pagination.Item>
                        ))}

                        <Pagination.Next
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage((p) => p + 1)}
                        />
                        <Pagination.Last
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(totalPages)}
                        />
                    </Pagination>
                </>
            ) : (
                <Alert variant="info">No products found</Alert>
            )}
        </Container>
    );
};

export default Products;
