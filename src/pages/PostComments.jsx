import { getpostComments } from "../Api/PostsApi";
import {
    Row,
    Col,
    Card,
    Alert,
    Badge,
    Stack
} from 'react-bootstrap';
import {
    BsHandThumbsUpFill,
} from "react-icons/bs";
import { useQuery } from '@tanstack/react-query';

const PostComments = ({ postID = 0 }) => {

    /* --------------------------------
     * FETCH POST COMMENTS WITH TANSTACK QUERY
     * -------------------------------- */
    const { data: postComments = [], isPending: isLoading } = useQuery({
        queryKey: ['postComments', postID],
        queryFn: async () => {
            const response = await getpostComments(postID);
            return response.data.comments || [];
        },
        enabled: !!postID,
        placeholderData: (previousData) => previousData,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    if (isLoading) {
        return (
            <Row className="mt-5">
                <Col>
                    <Alert variant="info">Fetching the Post Comments...</Alert>
                </Col>
            </Row>
        );
    }

    if (postComments.length > 0) {
        return (
            <>
                <Row className="mt-5">
                    <Col>
                        <h4 className="mb-4">Comments</h4>

                        {/* Single Comment */}
                        {postComments.map((comment, index) => {
                            let randomNumber = Math.floor(Math.random() * (70 - 50 + 1)) + 50;
                            return (
                                <Card className="mb-3 shadow-sm" key={index}>
                                    <Card.Body>
                                        <Stack direction="horizontal" gap={3}>

                                            {/* User Avatar */}
                                            <img
                                                src={`https://i.pravatar.cc/${randomNumber}`}
                                                alt={comment.user.fullName}
                                                style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    borderRadius: '50%',
                                                    objectFit: 'cover'
                                                }}
                                            />

                                            {/* Comment Content */}
                                            <div className="flex-grow-1">
                                                <div className="d-flex justify-content-between align-items-center mb-1">
                                                    <strong>{comment.user.fullName}</strong>
                                                    <Badge bg="light" text="dark">
                                                        <BsHandThumbsUpFill /> {comment.likes}
                                                    </Badge>
                                                </div>
                                                <p className="mb-0 text-muted">
                                                    {comment.body}
                                                </p>
                                            </div>
                                        </Stack>
                                    </Card.Body>
                                </Card>
                            )
                        })}

                    </Col>
                </Row>
            </>
        )
    }
}

export default PostComments;