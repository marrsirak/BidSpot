import React, { useState } from "react";
import  axios from "../../utils/axisoInstance";
import { useNavigate } from "react-router-dom";
import { Container, Title, Caption, PrimaryButton } from "../../components/common/Design";

const PasswordChange = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false); // State for toggling new password visibility
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // State for toggling confirm password visibility

  const commonClassNameOfInput = "w-full p-3 border border-gray-300 rounded-md mb-4"; // Assuming this is a shared style for inputs

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (newPassword !== confirmPassword) {
      return setError("Passwords do not match.");
    }

    try {
      const resetToken = localStorage.getItem("resetToken");

      const response = await axios.put(
        "/users/update-password",
        {
          newPassword,
          confirmPassword,
          resetToken, // Include the token in the request body
        }
      );

      if (response.status === 200) {
        setSuccessMessage("Password changed successfully!");
        localStorage.removeItem("resetToken");
        navigate("/login"); // Redirect to login after password change
      } else {
        throw new Error("Failed to change password.");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      setError(error.response?.data?.error || "Failed to change password.");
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
                Change Password
              </Title>
              <div className="flex items-center gap-3">
                <Title level={5} className="text-green font-normal text-xl">
                  Home
                </Title>
                <Title level={5} className="text-white font-normal text-xl">
                  /
                </Title>
                <Title level={5} className="text-white font-normal text-xl">
                  Change Password
                </Title>
              </div>
            </div>
          </Container>
        </div>
        <form onSubmit={handlePasswordChange} className="bg-white shadow-s3 w-1/3 m-auto my-16 p-8 rounded-xl">
          <div className="text-center">
            <Title level={5}>Create a New Password</Title>
          </div>
          {error && <div className="text-red-500 text-center mt-4 mb-2">{error}</div>}
          {successMessage && <div className="text-green-500 text-center mt-4 mb-2">{successMessage}</div>}
          <div className="relative py-5 mt-8">
            <Caption className="mb-2">Enter Your New Password *</Caption>
            <input
              type={showNewPassword ? "text" : "password"}
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={`${commonClassNameOfInput} pr-10`} // Added padding for the eye icon
              placeholder="Enter New Password"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-[45%] p-1 focus:outline-none"
              onMouseDown={() => setShowNewPassword(true)}
              onMouseUp={() => setShowNewPassword(false)}
              onMouseLeave={() => setShowNewPassword(false)}
            >
              <EyeIcon show={showNewPassword} />
            </button>
          </div>
          <div className="relative">
            <Caption className="mb-2">Confirm Your New Password *</Caption>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${commonClassNameOfInput} pr-10`} // Added padding for the eye icon
              placeholder="Confirm New Password"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-[45%] p-1 focus:outline-none"
              onMouseDown={() => setShowConfirmPassword(true)}
              onMouseUp={() => setShowConfirmPassword(false)}
              onMouseLeave={() => setShowConfirmPassword(false)}
            >
              <EyeIcon show={showConfirmPassword} />
            </button>
          </div>
          <PrimaryButton className="w-full rounded-none mt-10">Change Password</PrimaryButton>
        </form>
        <div className="bg-green w-96 h-96 rounded-full opacity-20 blur-3xl absolute bottom-96 right-0"></div>
      </section>
    </>
  );
};

export default PasswordChange;