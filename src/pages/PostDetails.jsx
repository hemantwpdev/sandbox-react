import { useParams, Link, useSearchParams } from "react-router-dom";
import { getPostDetails, getUserDetails } from "../Api/PostsApi";
import DefaultPostImage from '../assets/dummy-post-image.jpg';
import {
    Row,
    Col,
    Card,
    Container,
    Alert,
    Badge,
    Stack
} from 'react-bootstrap';
import {
    BsEyeFill,
    BsFillTagsFill,
    BsHandThumbsUpFill,
    BsHandThumbsDownFill
} from "react-icons/bs";
import { useQuery } from '@tanstack/react-query';
import { formatNumber } from "./Posts";
import PostComments from "./PostComments";

const PostDetails = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();

    /* --------------------------------
     * READ QUERY PARAMS
     * -------------------------------- */
    const page = searchParams.get('page') || 1;
    const order = searchParams.get('order') || '';

    /* --------------------------------
     * FETCH POST DETAILS WITH TANSTACK QUERY
     * -------------------------------- */
    const { data: postDetails, isPending: isPostLoading } = useQuery({
        queryKey: ['postDetails', id],
        queryFn: async () => {
            const response = await getPostDetails(id);
            return response.data;
        },
        placeholderData: (previousData) => previousData,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    /* --------------------------------
     * FETCH USER DETAILS WITH TANSTACK QUERY
     * -------------------------------- */
    const { data: userData, isPending: isUserLoading } = useQuery({
        queryKey: ['userData', postDetails?.userId],
        queryFn: async () => {
            if (!postDetails?.userId) return null;
            const response = await getUserDetails(postDetails.userId);
            return response.data;
        },
        enabled: !!postDetails?.userId,
        placeholderData: (previousData) => previousData,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    const isLoading = isPostLoading || isUserLoading;

    if (isLoading) {
        return (
            <Container className="mt-5">
                <Alert variant="info">Fetching the Post Data...</Alert>
            </Container>
        );
    }

    if (!postDetails) return null;

    /* --------------------------------
     * BUILD BACK URL SAFELY
     * -------------------------------- */
    const backUrl = `/posts?page=${page}${order ? `&order=${order}` : ''}`;

    return (
        <Container className="mb-5 mt-5">
            <Row className="mb-3">
                <Col>
                    <Link
                        to={backUrl}
                        style={{
                            background: '#000',
                            color: '#fff',
                            textDecoration: 'none',
                            borderRadius: '3px'
                        }}
                        className="p-2"
                    >
                        ← Back to Posts
                    </Link>
                </Col>
            </Row>

            <Row>
                <Col>
                    <Card>
                        <Card.Img
                            variant="top"
                            src={DefaultPostImage}
                            style={{ height: '500px', objectFit: 'cover' }}
                        />

                        <Card.Body>
                            <Card.Title>{postDetails.title}</Card.Title>
                            <Card.Text>{postDetails.body}</Card.Text>

                            <Stack direction="horizontal" gap={2} className="mb-3">
                                <Badge pill bg="secondary">
                                    <BsEyeFill /> {formatNumber(postDetails.views)}
                                </Badge>
                                <Badge pill bg="success">
                                    <BsHandThumbsUpFill /> {formatNumber(postDetails.reactions.likes)}
                                </Badge>
                                <Badge pill bg="danger">
                                    <BsHandThumbsDownFill /> {formatNumber(postDetails.reactions.dislikes)}
                                </Badge>
                            </Stack>

                            <Badge pill bg="info">
                                <BsFillTagsFill /> {postDetails.tags.join(", ")}
                            </Badge>
                        </Card.Body>

                        {userData && (
                            <Card.Footer>
                                <Badge bg="dark">
                                    <img
                                        src={userData.image}
                                        alt="User"
                                        style={{ width: '30px', marginRight: '8px' }}
                                    />
                                    {userData.firstName} {userData.lastName}
                                </Badge>
                            </Card.Footer>
                        )}
                    </Card>
                </Col>
            </Row>

            {/* -------------------------------- * COMMENTS SECTION  * -------------------------------- */}
            <PostComments postID={id} />
        </Container>
    );
};

export default PostDetails;
