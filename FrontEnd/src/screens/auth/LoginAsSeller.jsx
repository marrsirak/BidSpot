//import { FaFacebook, FaGoogle } from "react-icons/fa";
import { Caption, Container, CustomNavLink, Loader, PrimaryButton, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { toast } from "react-toastify";
import { loginUserAsSeller } from "../../redux/features/authSlice";

const initialState = {
  email: "",
  password: "",
};

export const LoginAsSeller = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(initialState);
  const [isChecked, setIsChecked] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // State for toggling password visibility
  const { email, password } = formData;
  const { isLoading } = useSelector((state) => state.auth);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error("Please fill all the required fields");
    }

    if (!isChecked) {
      setError("You must agree to the Terms & Policy.");
      return;
    }
    setError("");

    const userData = { email, password };
    dispatch(loginUserAsSeller(userData));
  };

  // Eye icon component
  const EyeIcon = ({ show }) => (
    <svg
      className={`w-5 h-5 ${show ? "text-blue-500" : "text-gray-400"}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={
          show
            ? "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M10.585 10.587l-2.829 2.828m4.242 2.828l-2.829-2.828m0 0l-2.122-2.121M12 11l.707.707M3 3l18 18"
        }
      />
    </svg>
  );

  return (
    <>
      {isLoading && <Loader />}
      <section className="regsiter pt-16 relative">
        <div className="bg-green w-96 h-96 rounded-full opacity-20 blur-3xl absolute top-2/3"></div>
        <div className="bg-[#241C37] pt-8 h-[40vh] relative content">
          <Container>
            <div>
              <Title level={3} className="text-white">
                Login Seller
              </Title>
              <div className="flex items-center gap-3">
                <Title level={5} className="text-green font-normal text-xl">
                  Home
                </Title>
                <Title level={5} className="text-white font-normal text-xl">
                  /
                </Title>
                <Title level={5} className="text-white font-normal text-xl">
                  Seller
                </Title>
              </div>
            </div>
          </Container>
        </div>
        <form onSubmit={handleLogin} className="bg-white shadow-s3 w-1/3 m-auto my-16 p-8 rounded-xl">
          <div className="text-center">
            <Title level={5}>Become A Seller</Title>
            <p className="mt-2 text-lg">
              You Must Login First <CustomNavLink href="/login">Log In</CustomNavLink>
            </p>
          </div>

          <div className="py-5 mt-8">
            <Caption className="mb-2">Enter Your Email *</Caption>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleInputChange}
              className={commonClassNameOfInput}
              placeholder="Enter Your Email"
            />
          </div>
          <div className="relative">
            <Caption className="mb-2">Password *</Caption>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={handleInputChange}
              className={`${commonClassNameOfInput} pr-10`} // Added padding for the eye icon
              placeholder="Enter Your Password"
            />
            <button
              type="button"
              className="absolute right-3 top-9 p-1 focus:outline-none"
              onMouseDown={() => setShowPassword(true)}
              onMouseUp={() => setShowPassword(false)}
              onMouseLeave={() => setShowPassword(false)}
            >
              <EyeIcon show={showPassword} />
            </button>
          </div>
          <div className="py-4">
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            <div className="flex items-center gap-2 py-4">
              <input
                type="checkbox"
                id="terms"
                checked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
              />
              <label htmlFor="terms" className="cursor-pointer">
                I agree to the{" "}
                <a href="/terms-and-policy" className="text-blue-500 hover:underline" onClick={(e) => e.preventDefault()}>
                  Terms and Policy
                </a>
              </label>
            </div>
          </div>
          <PrimaryButton className="w-full rounded-none my-5 uppercase">Become Seller</PrimaryButton>
          <p className="text-center mt-5">
            By clicking the seller button, you create a Seller account, and you agree to sellers{" "}
            <span className="text-green underline">Terms & Conditions</span> &{" "}
            <span className="text-green underline">Privacy Policy</span>.
          </p>
        </form>
        <div className="bg-green w-96 h-96 rounded-full opacity-20 blur-3xl absolute bottom-96 right-0"></div>
      </section>
    </>
  );
};