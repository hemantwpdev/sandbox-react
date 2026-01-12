import axios from 'axios';

const postApi = axios.create({
    baseURL: "https://dummyjson.com"
});

// Get Posts.
export const getPosts = (postsPerPage, skip, postsOrderBy) => {
    let apiRoute = `/posts?limit=${postsPerPage}&skip=${skip}`;
    if (postsOrderBy) {
        apiRoute += `&sortBy=views&order=${postsOrderBy}`
    }

    return postApi.get(apiRoute);
}

// Get Single Post.
export const getPostDetails = (postID) => {
    return postApi.get(`/posts/${postID}`);
}

// Get User Details.
export const getUserDetails = (userID) => {
    return postApi.get(`/users/${userID}`);
}

// Get Post Comments.
export const getpostComments = (postID) => {
    return postApi.get(`/posts/${postID}/comments`);
}

// Get Recipes.
export const getRecipes = (postsPerPage, skip) => {
    let apiRoute = `/recipes?limit=${postsPerPage}&skip=${skip}`;
    return postApi.get(apiRoute);
}