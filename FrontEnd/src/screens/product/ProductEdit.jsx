import { PrimaryButton, Caption, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { UseRedirectLoggedOutUser } from "../../hooks/useRedirectLoggedOutUser";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getAllProduct, getProduct, selectProduct, updateProduct } from "../../redux/features/productSlice";
import { useEffect, useState } from "react";

export const ProductEdit = () => {
  UseRedirectLoggedOutUser("/login");

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const productEdit = useSelector(selectProduct);
  const { isSuccess } = useSelector((state) => state.product);

  const [product, setProduct] = useState({});
  const [productImage, setProductImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Destructure product safely
  const {
    title = "",
    description = "",
    price = "",
    height = "",
    lengthpic = "",
    width = "",
    mediumused = "",
    weigth = "",
  } = product || {};

  // Fetch single product
  useEffect(() => {
    dispatch(getProduct(id));
  }, [dispatch, id]);

  // Update local state when productEdit changes
  useEffect(() => {
    if (productEdit) {
      setProduct(productEdit);
      setImagePreview(productEdit.image ? productEdit.image.filePath : null);
    }
  }, [productEdit]);

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file" && files && files[0]) {
      setProduct({ ...product, [name]: files[0] });
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const saveProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("height", height);
    formData.append("lengthpic", lengthpic);
    formData.append("width", width);
    formData.append("mediumused", mediumused);
    formData.append("weigth", weigth);
    formData.append("price", price);
    formData.append("description", description);
    if (productImage) {
      formData.append("image", productImage);
    }

    await dispatch(updateProduct({ id, formData }));
    dispatch(getAllProduct());

    if (isSuccess) {
      navigate("/product");
    }
  };

  return (
    <>
      <section className="bg-white shadow-s1 p-8 rounded-xl">
        <Title level={5} className="font-normal mb-5">
          Update Product
        </Title>
        <hr className="my-5" />
        <form onSubmit={saveProduct}>
          <div className="w-full">
            <Caption className="mb-2">Title *</Caption>
            <input
              type="text"
              value={title}
              onChange={handleInputChange}
              name="title"
              className={`${commonClassNameOfInput}`}
              placeholder="Title"
              required
            />
          </div>

          <div className="flex items-center gap-5 my-4">
            <div className="w-1/2">
              <Caption className="mb-2">Height (cm)</Caption>
              <input
                type="number"
                value={height}
                onChange={handleInputChange}
                name="height"
                placeholder="Height"
                className={`${commonClassNameOfInput}`}
              />
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">Length (cm)</Caption>
              <input
                type="number"
                value={lengthpic}
                onChange={handleInputChange}
                name="lengthpic"
                placeholder="Length"
                className={`${commonClassNameOfInput}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-5 my-4">
            <div className="w-1/2">
              <Caption className="mb-2">Width (cm)</Caption>
              <input
                type="number"
                value={width}
                onChange={handleInputChange}
                name="width"
                placeholder="Width"
                className={`${commonClassNameOfInput}`}
              />
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">Medium Used *</Caption>
              <input
                type="text"
                value={mediumused}
                onChange={handleInputChange}
                name="mediumused"
                placeholder="Medium Used"
                className={`${commonClassNameOfInput}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-5 mt-4">
            <div className="w-1/2">
              <Caption className="mb-2">Weight (kg)</Caption>
              <input
                type="number"
                value={weigth}
                onChange={handleInputChange}
                name="weigth"
                placeholder="Weight"
                className={`${commonClassNameOfInput}`}
              />
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">Price *</Caption>
              <input
                type="number"
                value={price}
                onChange={handleInputChange}
                name="price"
                placeholder="Price"
                className={`${commonClassNameOfInput}`}
                required
              />
            </div>
          </div>

          <div>
            <Caption className="mb-2">Description *</Caption>
            <textarea
              name="description"
              value={description}
              onChange={handleInputChange}
              className={`${commonClassNameOfInput}`}
              cols="30"
              rows="5"
            ></textarea>
          </div>
          <div>
            <Caption className="mb-2">Image</Caption>
            <input
              type="file"
              className={`${commonClassNameOfInput}`}
              name="image"
              onChange={handleImageChange}
            />
            {imagePreview !== null ? (
              <div>
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="mt-5 rounded-lg w-48 h-48 object-cover"
                />
              </div>
            ) : (
              <p>No Image Set For This Product</p>
            )}
          </div>
          <PrimaryButton type="submit" className="rounded-none my-5">
            Update
          </PrimaryButton>
        </form>
      </section>
    </>
  );
};
