import  axios from "../../utils/axisoInstance";

const createProduct = async (formData) => {
    const response = await axios.post(`/product`, formData,{
        withCredentials: true,
    });
    return response.data;
};

const getAllProduct = async () => {
    const response = await axios.get(`/product`, {
        withCredentials: true,
    });
    return response.data;
};

const getAllProductOfUser = async () => {
    const response = await axios.get(`/product/user`, {
        withCredentials: true,
    });
    return response.data;
};

const getAllWonedProductOfUser = async () => {
    const response = await axios.get(`/product/won-products`, {
        withCredentials: true,
    });
    return response.data;
};

const deleteProduct = async (id) => {
    const response = await axios.delete(`/product/${id}`, {
        withCredentials: true,
    });
    return response.data;
};

const getProduct = async (id) => {
    const response = await axios.get(`/product/${id}`, {
        withCredentials: true,
    });
    return response.data;
};

const updateProduct = async (id, formData) => {
    const response = await axios.put(`/product/${id}`, formData,{
        withCredentials: true,
    });
    return response.data;
};

const updateProductByAdmin = async (id, formData) => {
    const response = await axios.patch(`/product/admin/product-verified/${id}`, formData,{
        withCredentials: true,
    });
    return response.data;
};

const productService = {
    createProduct,
    getAllProduct,
    getAllProductOfUser,
    getAllWonedProductOfUser,
    deleteProduct,
    getProduct,
    updateProduct,
    updateProductByAdmin,
};

export default productService;