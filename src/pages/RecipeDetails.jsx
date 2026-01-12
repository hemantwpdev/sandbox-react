import { useEffect, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { getRecipeDetails, getRecipesByMealType } from "../Api/RecipesApi";
import {
    Container,
    Row,
    Col,
    Card,
    Badge,
    Stack,
    ListGroup,
    Alert
} from "react-bootstrap";
import {
    BsStarFill,
    BsClock,
    BsPeopleFill,
    BsBarChartFill,
    BsGlobe,
    BsFire,
    BsEggFried,
    BsTagFill
} from "react-icons/bs";

const RecipeDetails = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();

    /* --------------------------------
     * READ QUERY PARAMS (FOR BACK NAV)
     * -------------------------------- */
    const page = searchParams.get("page") || 1;
    const mealType = searchParams.get("mealType");
    const backUrl = mealType
    ? `/recipes/meal/${mealType}?page=${page}`
    : `/recipes?page=${page}`;

    /* --------------------------------
     * STATE
     * -------------------------------- */
    const [recipe, setRecipe] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    /* --------------------------------
     * FETCH RECIPE DETAILS
     * -------------------------------- */
    const fetchRecipeDetails = async () => {
        setIsLoading(true);
        try {
            const response = await getRecipeDetails(id);
            setRecipe(response.data);
        } catch (error) {
            console.error("Error fetching recipe details:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchRecipeDetails();
    }, [id]);

    if (isLoading) {
        return (
            <Container className="mt-5">
                <Alert variant="info">Fetching recipe details...</Alert>
            </Container>
        );
    }

    if (!recipe) return null;

    return (
        <Container className="mt-5 mb-5">
            {/* Back Button */}
            <Row className="mb-3">
                <Col>
                    <Link to={backUrl} className="btn btn-dark btn-sm">
                        ← Back
                    </Link>
                </Col>
            </Row>

            {/* Image */}
            <Row>
                <Col>
                    <Card className="shadow-sm mb-4">
                        <Card.Img
                            src={recipe.image}
                            style={{ height: "450px", objectFit: "cover" }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Title & Rating */}
            <Row className="mb-4">
                <Col>
                    <h2>{recipe.name}</h2>
                    <Badge bg="warning" text="dark" className="me-2">
                        <BsStarFill /> {recipe.rating}
                    </Badge>
                    <span className="text-muted">
                        ({recipe.reviewCount} reviews)
                    </span>
                </Col>
            </Row>

            {/* Meta Info */}
            <Row className="mb-4">
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Body>
                            <BsClock /> Prep Time: {recipe.prepTimeMinutes} mins
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Body>
                            <BsClock /> Cook Time: {recipe.cookTimeMinutes} mins
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Body>
                            <BsPeopleFill /> Servings: {recipe.servings}
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Body>
                            <BsBarChartFill /> Difficulty: {recipe.difficulty}
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Body>
                            <BsGlobe /> Cuisine: {recipe.cuisine}
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="h-100">
                        <Card.Body>
                            <BsFire /> Calories: {recipe.caloriesPerServing} kcal
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Meal Type & Tags */}
            <Row className="mb-4">
                <Col>
                    <Stack direction="horizontal" gap={2} className="flex-wrap">
                        {recipe.mealType.map((meal, index) => (
                            <Badge
                                key={index}
                                bg="info"
                                as={Link}
                                to={`/recipes/meal/${meal}`}
                                style={{ textDecoration: "none" }}
                            >
                                <BsEggFried /> {meal}
                            </Badge>
                        ))}
                        {recipe.tags.map((tag, index) => (
                            <Badge bg="secondary" key={index}>
                                <BsTagFill /> {tag}
                            </Badge>
                        ))}
                    </Stack>
                </Col>
            </Row>

            {/* Ingredients & Instructions */}
            <Row>
                <Col md={6} className="mb-4">
                    <Card className="h-100 shadow-sm">
                        <Card.Header>
                            <strong>Ingredients</strong>
                        </Card.Header>
                        <ListGroup variant="flush">
                            {recipe.ingredients.map((item, index) => (
                                <ListGroup.Item key={index}>
                                    • {item}
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>

                <Col md={6} className="mb-4">
                    <Card className="h-100 shadow-sm">
                        <Card.Header>
                            <strong>Instructions</strong>
                        </Card.Header>
                        <ListGroup variant="flush">
                            {recipe.instructions.map((step, index) => (
                                <ListGroup.Item key={index}>
                                    <strong>Step {index + 1}:</strong> {step}
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default RecipeDetails;
