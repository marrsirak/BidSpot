import  axios from "../../utils/axisoInstance";

const createCategory = async (formData) => {
    const response = await axios.post(`/category`, formData,{
        withCredentials: true,
    });
    return response.data;
};

const getAllCategory = async () => {
    const response = await axios.get(`/category`, {
        withCredentials: true,
    });
    return response.data;
};

const updateCategory = async (id, formData) => {
    const response = await axios.put(`/category/${id}`, formData,{
        withCredentials: true,
    });
    return response.data;
};

const deleteCategory = async (id) => {
    const response = await axios.delete(`/category/${id}`, {
        withCredentials: true,
    });
    return response.data;
};


const categoryService = {
    createCategory,
    getAllCategory,
    deleteCategory,
    updateCategory,
};

export default categoryService;