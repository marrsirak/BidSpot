import Cookies from 'js-cookie';
import React, { useCallback, useEffect, useState } from "react";
import { Title } from "../../router";
import { UseRedirectLoggedOutUser } from "../../hooks/useRedirectLoggedOutUser";
import { useDispatch, useSelector } from "react-redux";
import { getAllWonedProductOfUser } from "../../redux/features/productSlice";
import { Table } from "../../components/Table";
import  axios from "../../utils/axisoInstance";

export const WinningBidList = () => {
  UseRedirectLoggedOutUser("/"); // Redirect if user is not logged in
  const dispatch = useDispatch();
  const { wonedproducts } = useSelector((state) => state.product);

  const [loading, setLoading] = useState(false);
  const [verifiedProducts, setVerifiedProducts] = useState([]); // To track verified products
  const [isVerifying, setIsVerifying] = useState(false); // To track if the verification is in process

  useEffect(() => {
    // Fetch the list of products the user has won
    dispatch(getAllWonedProductOfUser());
  }, [dispatch]);

  const handlePayment = async (productId) => {
    if (!productId) {
      alert("Product ID is required!");
      return;
    }

    setLoading(true);

    try {
      const token = Cookies.get("token"); // Get the token from cookies

      if (!token) {
        alert("You need to log in first!");
        return;
      }

      const response = await axios.post(
        "/payments/pay-now",
        { productId },
        {
          headers: {
            Authorization: `Bearer ${token}`, // Add token from cookies
          },
          withCredentials: true,
        }
      );

      if (response.data.chapaResponse?.data?.checkout_url) {
        // Redirect user to Chapa payment page
        window.location.href = response.data.chapaResponse.data.checkout_url;
      } else {
        alert("Error initializing payment. Please try again.");
      }
    } catch (error) {
      alert("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPayment = useCallback(
    async (productId) => {
      if (verifiedProducts.includes(productId)) {
        return;
      }
  
      if (isVerifying) {
        return;
      }
  
      setIsVerifying(true);
  
      try {
        const token = Cookies.get("token");
  
        const response = await axios.post(
          "/payments/verify-payment",
          { productIds: [productId] },
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );
  
        if (response.data.success) {
          setVerifiedProducts((prev) => [...prev, productId]);
          dispatch(getAllWonedProductOfUser());
        } else {
          alert("Payment verification failed!");
        }
      } catch (error) {
        console.error("Verification Error:", error);
        alert("Error verifying payment.");
      } finally {
        setIsVerifying(false);
      }
    },
    [verifiedProducts, isVerifying, setIsVerifying, dispatch]
  );
  
  useEffect(() => {
    wonedproducts.forEach((product) => {
      if (!product.isPaid) {
        handleVerifyPayment(product._id);
      }
    });
  }, [wonedproducts, handleVerifyPayment]);

  return (
    <>
      <section className="shadow-s1 p-8 rounded-lg">
        <div className="flex justify-between">
          <Title level={5} className="font-normal">
            Winning Product Lists
          </Title>
        </div>
        <br />

        {wonedproducts && wonedproducts.length > 0 ? (
          <Table
            products={wonedproducts}
            isWon={true}
            onPayment={handlePayment} // Pass the payment handler to the Table component
            loading={loading} // Pass loading state to disable buttons
          />
        ) : (
          <div className="text-center py-5">
            <p className="text-gray-500">No products found. Start by creating a new product!</p>
          </div>
        )}
      </section>
    </>
  );
};