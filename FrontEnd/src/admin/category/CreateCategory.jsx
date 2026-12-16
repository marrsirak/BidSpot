import { Caption, PrimaryButton, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { UseRedirectLoggedOutUser } from "../../hooks/useRedirectLoggedOutUser";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { createCategory, getAllCategory } from "../../redux/features/categorySlice";

export const CreateCategory = () => {
  UseRedirectLoggedOutUser("/login");
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setTitle(e.target.value);
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setError("");

      await dispatch(createCategory({title})).unwrap();
      await dispatch(getAllCategory()).unwrap();
      navigate("/category");
    } catch (error) {
      setError("Failed to create categoy. Please Try Again")
    }
  }
  return (
    <>
      <section className="bg-white shadow-s1 p-8 rounded-xl">
        <Title level={5} className=" font-normal mb-5">
          Create Category
        </Title>
        <form onSubmit={handleSubmit}>
          <div className="w-full my-8">
            <Caption className="mb-2">Title *</Caption>
            <input onChange={handleInputChange} value={title} type="text" className={`${commonClassNameOfInput}`} placeholder="Title" required />
          </div>
          {/* //This one is an optional add */}
          {error && (
            <p className="text-red-500 mt-2">{error}</p>
          )}
          {/* //This one is an option add to make error used. */}
          <PrimaryButton type="submit" className="rounded-none my-5">
            CREATE
          </PrimaryButton>
        </form>
      </section>
    </>
  );
};
