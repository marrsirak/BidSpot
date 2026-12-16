import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Caption, Container, CustomNavLink, PrimaryButton, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { login } from "../../redux/features/authSlice";
import  axios from "../../utils/axisoInstance";

const initialState = {
  email: "",
  password: "",
};

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [showCodePopup, setShowCodePopup] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [showPassword, setShowPassword] = useState(false); // State for toggling password visibility
  const { email, password } = formData;
  const { isLoggedIn } = useSelector((state) => state.auth);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("You Have To Enter All The Required Fields!");
      return;
    }
    setError("");
    dispatch(login({ email, password }));
  };

  if (isLoggedIn) {
    navigate("/dashboard");
  }

  const handleForgotPassword = () => {
    setShowEmailPopup(true);
  };

  const handleSendCode = async () => {
    if (!resetEmail.trim()) return alert("Email cannot be empty.");

    try {
      const response = await axios.post(
        "/users/reset-password",
        { email: resetEmail } // sending the user's email
      );

      // Store the token in localStorage
      const { resetToken } = response.data;
      localStorage.setItem("resetToken", resetToken);

      if (response.status === 200) {
        const { code } = response.data; // Assuming the server returns the reset code
        setGeneratedCode(code); // Save the code for testing purposes
        console.log("Reset code sent successfully to:", resetEmail);
        setShowEmailPopup(false);
        setShowCodePopup(true);
        alert("Reset code sent successfully!");
      } else {
        throw new Error("Failed to send reset code");
      }
    } catch (error) {
      console.error("Error sending reset code:", error);
      alert("Failed to send reset code.");
    }
  };

  const handleVerifyCode = async () => {
    if (!verificationCode.trim()) return alert("Please enter the verification code.");

    try {
      const response = await axios.post(
        "/users/verify-reset-code",
        {
          code: verificationCode, // Only send the code
        }
      );

      if (response.status === 200) {
        console.log("Code verified successfully!");
        // Redirect or show success message
        setShowCodePopup(false);
        navigate("/update-password");
      } else {
        throw new Error("Failed to verify the code");
      }
    } catch (error) {
      console.error("Error verifying reset code:", error);
      alert("Failed to verify the reset code.");
    }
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
      <section className="regsiter pt-16 relative">
        <div className="bg-green w-96 h-96 rounded-full opacity-20 blur-3xl absolute top-2/3"></div>
        <div className="bg-[#241C37] pt-8 h-[40vh] relative content">
          <Container>
            <div>
              <Title level={3} className="text-white">
                Log In
              </Title>
              <div className="flex items-center gap-3">
                <Title level={5} className="text-green font-normal text-xl">
                  Home
                </Title>
                <Title level={5} className="text-white font-normal text-xl">
                  /
                </Title>
                <Title level={5} className="text-white font-normal text-xl">
                  Log In
                </Title>
              </div>
            </div>
          </Container>
        </div>
        <form onSubmit={handleLogin} className="bg-white shadow-s3 w-1/3 m-auto my-16 p-8 rounded-xl">
          <div className="text-center">
            <Title level={5}>Welcome Back!</Title>
            <p className="mt-2 text-lg">
              First time here? <CustomNavLink href="/register">Register Now!</CustomNavLink>
            </p>
          </div>
          {error && <div className="text-red-500 text-center mt-4 mb-2">{error}</div>}
          <div className="py-5 mt-8">
            <Caption className="mb-2">Enter Your Email *</Caption>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleInputChange}
              className={commonClassNameOfInput}
              placeholder="Enter Your Email"
              required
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
              required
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
          <div className="mt-2 text-right">
            <button type="button" className="text-blue-500" onClick={handleForgotPassword}>
              Forgot Password?
            </button>
          </div>
          <PrimaryButton className="w-full rounded-none mt-10">LOGIN</PrimaryButton>
        </form>
        <div className="bg-green w-96 h-96 rounded-full opacity-20 blur-3xl absolute bottom-96 right-0"></div>
      </section>

      {showEmailPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <Title level={4} className="text-center">
              Reset Password
            </Title>
            <Caption className="mb-2">Enter your email address</Caption>
            <input
              type="email"
              className={commonClassNameOfInput}
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
            <PrimaryButton className="w-full mt-4" onClick={handleSendCode}>
              Send Code
            </PrimaryButton>
          </div>
        </div>
      )}

      {showCodePopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <Title level={4} className="text-center">
              Enter Verification Code
            </Title>
            <Caption className="mb-2">A 6-digit code was sent to your email</Caption>
            <input
              type="text"
              className={commonClassNameOfInput}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Enter the code"
              required
            />
            <PrimaryButton className="w-full mt-4" onClick={handleVerifyCode}>
              Verify
            </PrimaryButton>
          </div>
        </div>
      )}
    </>
  );
};
