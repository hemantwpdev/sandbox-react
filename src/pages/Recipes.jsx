import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getRecipes, getSeaarchRecipes } from "../Api/RecipesApi";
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
    BsClock,
    BsPeopleFill,
    BsBarChartFill,
    BsGlobe,
    BsFire,
    BsEggFried
} from "react-icons/bs";

const recipesPerPage = 12;

const Recipes = () => {
    /* --------------------------------
     * URL PARAMS
     * -------------------------------- */
    const [searchParams, setSearchParams] = useSearchParams();

    const pageFromUrl = Number(searchParams.get("page")) || 1;
    const searchFromUrl = searchParams.get("search") || "";

    /* --------------------------------
     * STATE
     * -------------------------------- */
    const [recipes, setRecipes] = useState([]);
    const [totalRecipes, setTotalRecipes] = useState(0);
    const [currentPage, setCurrentPage] = useState(pageFromUrl);
    const [searchText, setSearchText] = useState(searchFromUrl);
    const [searchInput, setSearchInput] = useState(searchFromUrl);
    const [isLoading, setIsLoading] = useState(false);

    /* --------------------------------
     * SYNC URL → STATE
     * -------------------------------- */
    useEffect(() => {
        setCurrentPage(pageFromUrl);
        setSearchText(searchFromUrl);
        setSearchInput(searchFromUrl);
    }, [pageFromUrl, searchFromUrl]);

    /* --------------------------------
     * FETCH RECIPES
     * -------------------------------- */
    const fetchRecipes = async (page, keyword) => {
        setIsLoading(true);
        try {
            const skip = (page - 1) * recipesPerPage;

            const response = keyword
                ? await getSeaarchRecipes(keyword, recipesPerPage, skip)
                : await getRecipes(recipesPerPage, skip);

            setRecipes(response.data.recipes);
            setTotalRecipes(response.data.total);
        } catch (error) {
            console.error("Error fetching recipes:", error);
        } finally {
            setIsLoading(false);
        }
    };

    /* --------------------------------
     * FETCH + SYNC STATE → URL
     * -------------------------------- */
    useEffect(() => {
        fetchRecipes(currentPage, searchText);

        const params = {};
        if (currentPage > 1) params.page = currentPage;
        if (searchText) params.search = searchText;

        setSearchParams(params);
    }, [currentPage, searchText, setSearchParams]);

    const totalPages = Math.ceil(totalRecipes / recipesPerPage);

    /* --------------------------------
     * SEARCH HANDLER
     * -------------------------------- */
    const handleSearch = () => {
        setCurrentPage(1);
        setSearchText(searchInput.trim());
    };

    /* --------------------------------
     * SEARCH HANDLER
     * -------------------------------- */
    const handleClearSearch = () => {
        setSearchInput("");
        setSearchText("");
        setCurrentPage(1);
        setSearchParams({});
    };

    return (
        <Container className="mt-5 mb-5">
            <h1 className="mb-4">Recipes</h1>

            {/* SEARCH BAR */}
            <Row className="mb-4 align-items-center">
                <Col md={searchText ? 7 : 8}>
                    <Form.Control
                        placeholder="Search recipes..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                </Col>

                <Col md={searchText ? 3 : 4}>
                    <Button
                        variant="dark"
                        className="w-100"
                        onClick={handleSearch}
                    >
                        Search
                    </Button>
                </Col>

                {searchText && (
                    <Col md={2}>
                        <Button
                            variant="outline-secondary"
                            className="w-100"
                            onClick={handleClearSearch}
                        >
                            Clear
                        </Button>
                    </Col>
                )}
            </Row>


            {isLoading ? (
                <Alert variant="info">Fetching recipes...</Alert>
            ) : recipes.length ? (
                <>
                    <Row>
                        {recipes.map((recipe) => (
                            <Col xs={12} md={6} lg={4} key={recipe.id} className="mb-4">
                                <Card className="h-100 shadow-sm">
                                    <Card.Img
                                        variant="top"
                                        src={recipe.image}
                                        style={{ height: 200, objectFit: "cover" }}
                                    />

                                    <Card.Body>
                                        <Card.Title>{recipe.name}</Card.Title>

                                        <Badge bg="warning" text="dark">
                                            <BsStarFill /> {recipe.rating}
                                        </Badge>

                                        <Stack gap={2} className="mt-3 text-muted">
                                            <div>
                                                <BsClock />{" "}
                                                {recipe.cookTimeMinutes + recipe.prepTimeMinutes} mins
                                            </div>
                                            <div>
                                                <BsPeopleFill /> Serves {recipe.servings}
                                            </div>
                                            <div>
                                                <BsBarChartFill /> {recipe.difficulty}
                                            </div>
                                            <div>
                                                <BsGlobe /> {recipe.cuisine}
                                            </div>
                                            <div>
                                                <BsFire /> {recipe.caloriesPerServing} kcal
                                            </div>
                                        </Stack>
                                    </Card.Body>

                                    <Card.Footer className="bg-white">
                                        <Stack
                                            direction="horizontal"
                                            gap={2}
                                            className="flex-wrap mb-2"
                                        >
                                            {recipe.mealType.map((meal, index) => (
                                                <Badge
                                                    key={index}
                                                    bg="info"
                                                    as={Link}
                                                    to={`/recipes/meal/${meal}?page=${currentPage}`}
                                                    style={{ textDecoration: "none" }}
                                                >
                                                    <BsEggFried /> {meal}
                                                </Badge>
                                            ))}
                                        </Stack>

                                        <Link
                                            to={`/recipe/${recipe.id}?page=${currentPage}${searchText ? `&search=${searchText}` : ""}`}
                                            className="btn btn-dark btn-sm"
                                        >
                                            View Recipe
                                        </Link>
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
                <Alert variant="info">No recipes found</Alert>
            )}
        </Container>
    );
};


export default Recipes;
