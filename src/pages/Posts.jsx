import { useEffect, useState } from 'react';
import { getPosts } from '../Api/PostsApi';
import { Link, useSearchParams } from 'react-router-dom';
import Nav from 'react-bootstrap/Nav';
import DefaultPostImage from '../assets/dummy-post-image.jpg';
import {
    Row,
    Col,
    Card,
    Button,
    Container,
    Alert,
    Breadcrumb,
    Badge,
    Stack,
    Pagination,
    Form
} from 'react-bootstrap';
import {
    BsEyeFill,
    BsFillTagsFill,
    BsHandThumbsUpFill,
    BsHandThumbsDownFill
} from "react-icons/bs";
import { useQuery } from '@tanstack/react-query';

const postsPerPage = 6;

const Posts = () => {
    /* --------------------------------
     * URL QUERY PARAMS
     * -------------------------------- */
    const [searchParams, setSearchParams] = useSearchParams();

    const pageFromUrl = Number(searchParams.get('page')) || 1;
    const orderFromUrl = searchParams.get('order') || '';

    /* --------------------------------
     * STATE
     * -------------------------------- */
    const [currentPage, setCurrentPage] = useState(pageFromUrl);
    const [postsOrderBy, setPostsOrderBy] = useState(orderFromUrl);

    /* --------------------------------
     * SYNC URL → STATE (Back / Refresh)
     * -------------------------------- */
    useEffect(() => {
        setCurrentPage(pageFromUrl);
        setPostsOrderBy(orderFromUrl);
    }, [pageFromUrl, orderFromUrl]);

    /* --------------------------------
     * API FETCH WITH TANSTACK QUERY
     * -------------------------------- */
    const { data: postsData, isPending } = useQuery({
        queryKey: ['posts', currentPage, postsOrderBy],
        queryFn: async () => {
            const skip = (currentPage - 1) * postsPerPage;
            const response = await getPosts(postsPerPage, skip, postsOrderBy);
            return response.data;
        },
        placeholderData: (previousData) => previousData,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    const posts = postsData?.posts || [];
    const totalPosts = postsData?.total || 0;

    /* --------------------------------
     * SYNC STATE → URL
     * -------------------------------- */
    useEffect(() => {
        const params = {};
        if (currentPage > 1) params.page = currentPage;
        if (postsOrderBy) params.order = postsOrderBy;

        setSearchParams(params);
    }, [currentPage, postsOrderBy, setSearchParams]);

    const totalPages = Math.ceil(totalPosts / postsPerPage);

    /* --------------------------------
     * PAGINATION HELPERS
     * -------------------------------- */
    const getPageNumbers = () => {
        const delta = 2;
        const range = [];

        for (
            let i = Math.max(1, currentPage - delta);
            i <= Math.min(totalPages, currentPage + delta);
            i++
        ) {
            range.push(i);
        }

        const pages = new Set(range);
        pages.add(1);
        if (totalPages > 1) pages.add(totalPages);

        return Array.from(pages).sort((a, b) => a - b);
    };

    const renderPaginationItems = () => {
        const items = [];
        let prev = 0;

        getPageNumbers().forEach((page) => {
            if (page - prev > 1) {
                items.push(
                    <Pagination.Ellipsis key={`ellipsis-${prev}`} disabled />
                );
            }

            items.push(
                <Pagination.Item
                    key={page}
                    active={page === currentPage}
                    onClick={() => setCurrentPage(page)}
                >
                    {page}
                </Pagination.Item>
            );

            prev = page;
        });

        return items;
    };

    /* --------------------------------
     * RESET FILTER
     * -------------------------------- */
    const handleResetFilter = () => {
        setPostsOrderBy('');
        setCurrentPage(1);
        setSearchParams({});
    };

    return (
        <Container className="mb-5 mt-5">
            <Row>
                <h1 className="mb-3 mt-3">Our Posts</h1>
                <Breadcrumb>
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
                        Home
                    </Breadcrumb.Item>
                    <Breadcrumb.Item active>Posts</Breadcrumb.Item>
                </Breadcrumb>
            </Row>

            {!isPending ? (
                posts.length ? (
                    <>
                        <Row className="mb-3">
                            <Col md={4}>
                                <Form.Select
                                    value={postsOrderBy}
                                    onChange={(e) => {
                                        setPostsOrderBy(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                >
                                    <option value="">Sort Posts By View</option>
                                    <option value="asc">Asc</option>
                                    <option value="desc">Desc</option>
                                </Form.Select>
                            </Col>

                            <Col md={4}>
                                {postsOrderBy && (
                                    <Button variant="dark" onClick={handleResetFilter}>
                                        Reset Filter
                                    </Button>
                                )}
                            </Col>
                        </Row>

                        <Row>
                            {posts.map((post) => (
                                <Col xs={12} md={6} lg={4} key={post.id} className="mb-4">
                                    <Card>
                                        <Card.Img
                                            variant="top"
                                            src={DefaultPostImage}
                                            style={{ height: 200, objectFit: 'cover' }}
                                        />
                                        <Card.Body>
                                            <Card.Title>
                                                {post.title.slice(0, 50)}...
                                            </Card.Title>
                                            <Card.Text>
                                                {post.body.slice(0, 150)}...
                                            </Card.Text>

                                            <Stack direction="horizontal" gap={2} className="mb-3">
                                                <Badge pill bg="secondary">
                                                    <BsEyeFill /> {formatNumber(post.views)}
                                                </Badge>
                                                <Badge pill bg="success">
                                                    <BsHandThumbsUpFill /> {formatNumber(post.reactions.likes)}
                                                </Badge>
                                                <Badge pill bg="danger">
                                                    <BsHandThumbsDownFill /> {formatNumber(post.reactions.dislikes)}
                                                </Badge>
                                            </Stack>

                                            <Badge pill bg="info">
                                                <BsFillTagsFill /> {post.tags.join(', ')}
                                            </Badge>
                                        </Card.Body>

                                        <Card.Footer>
                                            <Nav.Link
                                                as={Link}
                                                to={`/post/${post.id}?page=${currentPage}${postsOrderBy ? `&order=${postsOrderBy}` : ''}`}
                                                className="readmore-link p-2 mt-2"
                                            >
                                                Read Post
                                            </Nav.Link>
                                        </Card.Footer>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        {totalPages > 1 && (
                            <Row>
                                <Pagination className="justify-content-md-center">
                                    <Pagination.First
                                        onClick={() => setCurrentPage(1)}
                                        disabled={currentPage === 1}
                                    />
                                    <Pagination.Prev
                                        onClick={() =>
                                            setCurrentPage((prev) => Math.max(prev - 1, 1))
                                        }
                                        disabled={currentPage === 1}
                                    />

                                    {renderPaginationItems()}

                                    <Pagination.Next
                                        onClick={() =>
                                            setCurrentPage((prev) =>
                                                Math.min(prev + 1, totalPages)
                                            )
                                        }
                                        disabled={currentPage === totalPages}
                                    />
                                    <Pagination.Last
                                        onClick={() => setCurrentPage(totalPages)}
                                        disabled={currentPage === totalPages}
                                    />
                                </Pagination>
                            </Row>
                        )}
                    </>
                ) : (
                    <Row>
                        <Alert variant="info">
                            <Alert.Heading>No Posts Found</Alert.Heading>
                        </Alert>
                    </Row>
                )
            ) : (
                <Row>
                    <Alert variant="info">Fetching the Posts...</Alert>
                </Row>
            )}
        </Container>
    );
};

export default Posts;

/* --------------------------------
 * UTIL
 * -------------------------------- */
export const formatNumber = (num = 0) => {
    if (num == null || isNaN(num) || typeof num !== 'number' || num < 0) {
        return '0';
    }
    if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
};
