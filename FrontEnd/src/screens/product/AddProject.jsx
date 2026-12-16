import { CategoryDropDown, Caption, PrimaryButton, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { UseRedirectLoggedOutUser } from "../../hooks/useRedirectLoggedOutUser";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { createProduct } from "../../redux/features/productSlice";

const initialState = {
  title: "",
  description: "",
  price: "",
  height: "",
  lengthpic: "",
  width: "",
  mediumused: "",
  weigth: "",
  category: null,
  auctionEndTime: "",
  midbidgap: "",// New field for auction end time
};

export const AddProduct = () => {
  UseRedirectLoggedOutUser("/login");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [product, setProduct] = useState(initialState);
  const [productImage, setProductImage] = useState("");
  const [productWarrant, setProductWarrant] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const { title, description, price, height, lengthpic, width, mediumused, weigth, category, auctionEndTime, minBidGap } = product;
  const { isSuccess } = useSelector((state) => state.product);

  // Get the user's role or status (assuming it's stored in the `auth` state)
  const { user } = useSelector((state) => state.auth);
  const isBank = user?.role === "bank"; // Check if the user is a "bank"

  // Get today's date in YYYY-MM-DD format
  const todayDate = new Date().toISOString().slice(0, 16);

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
  
    if (type === "file" && files && files[0]) {
      setProduct({ ...product, [name]: files[0] }); // Save the file to state
      setImagePreview(URL.createObjectURL(files[0])); // Generate and set the preview
    } else {
      setProduct({ ...product, [name]: value }); // Update other input types
    }
  };

  const handleCourtWarrantUpload = (e) => {
    const file = e.target.files[0]; // Get the first selected file
    if (file) {
      setProductWarrant(file);
    } 
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0]; // Get the first selected file
    if (file) {
      setProductImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result); // Set the preview state to the data URL
      };
      reader.readAsDataURL(file); // Read the file as a data URL
    } else {
      setImagePreview(null); // Reset the preview if no file is selected
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("height", height);
    formData.append("lengthpic", lengthpic);
    formData.append("width", width);
    formData.append("mediumused", mediumused);
    formData.append("weigth", weigth);
    formData.append("courtWarrant", productWarrant);
    formData.append("image", productImage);
    formData.append("auctionEndTime", auctionEndTime);
    formData.append("minBidGap", minBidGap); // Add auction end time to form data

    if (category) {
      formData.append("category", category.label);
    }

    await dispatch(createProduct(formData));
    if (isSuccess) {
      navigate("/product");
    }
  };

  return (
    <section className="bg-white shadow-s1 p-8 rounded-xl">
      <Title level={5} className="font-normal mb-5">
        Create Product
      </Title>
      <hr className="my-5" />
      <form onSubmit={handleSubmit}>
        <div className="w-full">
          <Caption className="mb-2">Title *</Caption>
          <input
            type="text"
            value={product?.title}
            onChange={handleInputChange}
            name="title"
            className={`${commonClassNameOfInput}`}
            placeholder="Title"
            required
          />
        </div>
        <div className="py-5">
          <Caption className="mb-2">Category *</Caption>
          <CategoryDropDown
            value={category}
            onChange={(selectedCategory) =>
              setProduct({ ...product, category: selectedCategory })
            }
            className={`${commonClassNameOfInput}`}
          />
        </div>
        {category && (
          <>
            {/* Other fields like height, length, width, etc. */}
            <div className="flex items-center gap-5 my-4">
              <div className="w-1/2">
                <Caption className="mb-2">Height (cm)</Caption>
                <input
                  type="number"
                  value={product?.height}
                  onChange={handleInputChange}
                  name="height"
                  placeholder="height"
                  className={`${commonClassNameOfInput}`}
                />
              </div>
              <div className="w-1/2">
                <Caption className="mb-2">Length (cm)</Caption>
                <input
                  type="number"
                  value={product?.lengthpic}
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
                  value={product?.width}
                  onChange={handleInputChange}
                  name="width"
                  placeholder="width"
                  className={`${commonClassNameOfInput}`}
                />
              </div>
              <div className="w-1/2">
                <Caption className="mb-2">
                  Medium used <span className=" text-purple-400 italic">(Typically, pencil, ink, charcoal or other)</span>
                </Caption>
                <input
                  type="text"
                  value={product?.mediumused}
                  onChange={handleInputChange}
                  name="mediumused"
                  placeholder="Medium used"
                  className={commonClassNameOfInput}
                />
              </div>
            </div>

            <div className="flex items-center gap-5 mt-4">
              <div className="w-1/2">
                <Caption className="mb-2">
                  Weight of piece <span className=" text-purple-400 italic">(kg)</span>
                </Caption>
                <input
                  type="number"
                  value={product?.weigth}
                  onChange={handleInputChange}
                  name="weigth"
                  placeholder="weigth"
                  className={`${commonClassNameOfInput}`}
                />
              </div>
              <div className="w-1/2">
                <Caption className="mb-2">Starting Price*</Caption>
                <input
                  type="number"
                  value={product?.price}
                  onChange={handleInputChange}
                  name="price"
                  className={`${commonClassNameOfInput}`}
                  placeholder="Price"
                  required
                />
              </div>
            </div>
          </>
        )}

        {/* New Date Picker for auction end time */}
        <div className="flex items-center gap-5 mt-4">
          <div className="w-1/2">
            <Caption className="mb-2">Auction End Time *</Caption>
            <input
              type="datetime-local"
              name="auctionEndTime"
              value={auctionEndTime}
              onChange={handleInputChange}
              min={todayDate} // Restrict to future dates and times only
              className={`${commonClassNameOfInput}`}
              required
            />
          </div>

          <div className="w-1/2">
            <Caption className="mb-2">Minimum Bidding Gap *</Caption>
            <input
              type="number"
              name="minBidGap"
              value={minBidGap}
              onChange={handleInputChange}
              min="0" // Ensure the value is a positive number
              className={`${commonClassNameOfInput}`}
              required
              placeholder="Enter minimum bidding gap"
            />
          </div>
        </div>
        <div>
          <Caption className="mb-2">Description *</Caption>
          <textarea
            name="description"
            value={product?.description}
            onChange={handleInputChange}
            className={`${commonClassNameOfInput}`}
            cols="30"
            rows="5"
          ></textarea>
        </div>

        {/* Conditional upload for court warrant only visible for 'bank' users */}
        {isBank && (
          <div>
            <Caption className="mb-2">Court Warrant</Caption>
            <input
              type="file"
              name="courtWarrant"
              onChange={handleCourtWarrantUpload}
              className={`${commonClassNameOfInput}`}
            />
          </div>
        )}

        <div>
          <Caption className="mb-2">Image</Caption>
          <input
            type="file"
            className={`${commonClassNameOfInput}`}
            name="image"
            onChange={(e) => handleImageChange(e)}
          />
          {imagePreview !== null ? (
            <div>
              <img
                src={imagePreview}
                alt="Product Preview"
                className="mt-5 rounded-lg w-48 h-48 object-cover"
              />
            </div>
          ) : (
            <p>No Image Set For This Product</p>
          )}
        </div>

        <PrimaryButton type="submit" className="rounded-none my-5">
          CREATE
        </PrimaryButton>
      </form>
    </section>
  );
};