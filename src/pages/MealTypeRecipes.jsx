import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getRecipesByMealType } from "../Api/RecipesApi";
import {
    Container, Row, Col, Card, Badge, Stack, Pagination, Alert
} from "react-bootstrap";
import {
    BsStarFill, BsClock, BsPeopleFill, BsBarChartFill, BsGlobe, BsFire, BsEggFried
} from "react-icons/bs";

const recipesPerPage = 12;

const MealTypeRecipes = () => {
    const { mealType } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const pageFromUrl = Number(searchParams.get("page")) || 1;

    const [recipes, setRecipes] = useState([]);
    const [total, setTotal] = useState(0);
    const [currentPage, setCurrentPage] = useState(pageFromUrl);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setCurrentPage(pageFromUrl);
    }, [pageFromUrl]);

    const fetchRecipes = async (page) => {
        setLoading(true);
        try {
            const skip = (page - 1) * recipesPerPage;
            const res = await getRecipesByMealType(mealType, recipesPerPage, skip);
            setRecipes(res.data.recipes);
            setTotal(res.data.total);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecipes(currentPage);
        setSearchParams(currentPage > 1 ? { page: currentPage } : {});
    }, [currentPage, mealType]);

    const totalPages = Math.ceil(total / recipesPerPage);

    return (
        <Container className="mt-5 mb-5">
            <h1>{mealType} Recipes</h1>

            {loading ? (
                <Alert>Loading recipes...</Alert>
            ) : (
                <>
                    <Row>
                        {recipes.map((recipe) => (
                            <Col lg={4} md={6} key={recipe.id} className="mb-4">
                                <Card className="h-100">
                                    <Card.Img src={recipe.image} style={{ height: 200, objectFit: "cover" }} />
                                    <Card.Body>
                                        <Card.Title>{recipe.name}</Card.Title>
                                        <Badge bg="warning" text="dark">
                                            <BsStarFill /> {recipe.rating}
                                        </Badge>

                                        <Stack className="mt-2 text-muted">
                                            <div><BsClock /> {recipe.cookTimeMinutes + recipe.prepTimeMinutes} mins</div>
                                            <div><BsPeopleFill /> Serves {recipe.servings}</div>
                                            <div><BsBarChartFill /> {recipe.difficulty}</div>
                                            <div><BsGlobe /> {recipe.cuisine}</div>
                                            <div><BsFire /> {recipe.caloriesPerServing} kcal</div>
                                        </Stack>
                                    </Card.Body>

                                    <Card.Footer className="bg-white">
                                        <Stack direction="horizontal" gap={2} className="flex-wrap mb-2">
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
                                        </Stack>

                                        <Link
                                            to={`/recipe/${recipe.id}?page=${currentPage}&mealType=${mealType}`}
                                            className="btn btn-dark btn-sm"
                                        >
                                            View Recipe
                                        </Link>
                                    </Card.Footer>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    <Pagination className="justify-content-center">
                        {[...Array(totalPages)].map((_, i) => (
                            <Pagination.Item
                                key={i + 1}
                                active={i + 1 === currentPage}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </Pagination.Item>
                        ))}
                    </Pagination>
                </>
            )}
        </Container>
    );
};

export default MealTypeRecipes;
