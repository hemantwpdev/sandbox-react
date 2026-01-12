import axios from 'axios';

const RecipesApi = axios.create({
    baseURL: "https://dummyjson.com"
});

// Get Recipes.
export const getRecipes = (recipesPerPage, skip) => {
    let apiRoute = `/recipes?limit=${recipesPerPage}&skip=${skip}`;
    return RecipesApi.get(apiRoute);
}

// Get Single Recipe.
export const getRecipeDetails = (recipeID) => {
    return RecipesApi.get(`/recipes/${recipeID}`);
}

// Get Recipes By Meal Type
export const getRecipesByMealType = (mealType, limit, skip) => {
    return RecipesApi.get(
        `/recipes/meal-type/${mealType}?limit=${limit}&skip=${skip}`
    );
};

// Search Recipes.
export const getSeaarchRecipes = (keyWord, recipesPerPage, skip) => {
    let apiRoute = `/recipes/search?q=${keyWord}&limit=${recipesPerPage}&skip=${skip}`;
    return RecipesApi.get(apiRoute);
}