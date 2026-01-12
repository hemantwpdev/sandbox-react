import axios from 'axios';

const ProductsApi = axios.create({
    baseURL: "https://dummyjson.com"
});

// Get Products.
export const getProducts = (productsPerPage, skip, productsOrderBy) => {
    let apiRoute = `/products?limit=${productsPerPage}&skip=${skip}`;
    if (productsOrderBy) {
        apiRoute += `&sortBy=price&order=${productsOrderBy}`;
    }
    return ProductsApi.get(apiRoute);
}

// Get Products by Category.
export const getProductsByCategory = (category, productsPerPage, skip, productsOrderBy) => {
    let apiRoute = `/products/category/${category}?limit=${productsPerPage}&skip=${skip}`;
    if (productsOrderBy) {
        apiRoute += `&sortBy=price&order=${productsOrderBy}`;
    }
    return ProductsApi.get(apiRoute);
}

// Get Products Categories.
export const getProductsCategories = () => {
    let apiRoute = `/products/categories`;
    return ProductsApi.get(apiRoute);
}

// Get Single Product.
export const getProductDetails = (productID) => {
    return ProductsApi.get(`/products/${productID}`);
}