import { TiEyeOutline } from "react-icons/ti";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import axiosInstance from '../utils/axisoInstance'; //import axiosInstance, { baseURL } from '../utils/axisoInstance';
import { toast } from "react-toastify";
import { getAllProduct } from "../redux/features/productSlice";
import { useDispatch } from "react-redux";

export const Table = ({ products, sellProduct, delProduct, isAdmin, isWon, onPayment }) => {
  const [loading, setLoading] = useState(false); // For managing loading state
  const dispatch = useDispatch()
  // Function to handle verification update
  const handleVerificationUpdate = async (productId) => {
    try {
      setLoading(true); // Set loading to true when the request starts

      // Make the API call to update the verification status
      const response = await axiosInstance.put(`/product/verify/${productId}`);

      // Optionally, handle the response or update the local state to reflect the changes
      if (response.status === 200) {
        // You can update the local state or just re-fetch the product list if necessary
        toast("Product verified successfully!");
        await dispatch(getAllProduct());
      } else {
        toast("Error updating verification status");
      }
    } catch (error) {
      //console.error("Error updating verification:", error);
      toast("Error updating verification status");
    } finally {
      setLoading(false); // Reset loading state after the request completes
    }
  };

  const downloadFile = async (url, fileName) => {
    try {
      const response = await fetch(url, {
        mode: "cors", // Ensure cross-origin requests work
      });
  
      if (!response.ok) {
        throw new Error(`Failed to fetch file: ${response.statusText}`);
      }
  
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="relative overflow-x-auto rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500">
        <thead className="text-xs text-white uppercase bg-black">
          <tr>
            <th scope="col" className="px-6 py-5">
              S.N
            </th>
            <th scope="col" className="px-6 py-5">
              Title
            </th>
            <th scope="col" className="px-6 py-3">
              Commission
            </th>
            <th scope="col" className="px-6 py-3">
              Original Price
            </th>
            <th scope="col" className="px-6 py-3">
              {isAdmin ? "Warrant" : "Highest Bid"}
            </th>
            <th scope="col" className="px-6 py-3">
              Image
            </th>
            {isWon && (
              <th scope="col" className="px-6 py-3">
                Payment
              </th>
            )}
            {!isWon && (
              <>
                <th scope="col" className="px-6 py-3">
                  Verify
                </th>
                {!isAdmin && (
                  <th scope="col" className="px-6 py-3">
                    Status
                  </th>
                )}
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr className="bg-white border-b hover:bg-gray-50" key={index}>
              <td className="px-6 py-4">{index + 1}</td>
              <td className="px-6 py-4">{product?.title?.slice(0, 15)}...</td>
              <td className="px-6 py-4">{product?.commission}%</td>
              <td className="px-6 py-4">{product?.price}</td>
              <td className="px-6 py-4">
                {isAdmin ? (
                  product?.courtWarrant ? (
                    <button
                      onClick={() => downloadFile(product.courtWarrant.filePath, product.courtWarrant.fileName)}
                      className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
                    >
                      Download
                    </button>
                  ) : (
                    <span className="text-gray-500">No Warrant</span>
                  )
                ) : (
                  product?.highestBid ? product.highestBid : "No bids"
                )}
              </td>
              <td className="px-6 py-4">
                <img className="w-10 h-10 rounded-md" src={product?.image?.filePath} alt="Product" />
              </td>
              {!isWon && (
                <>
                  <td className="px-6 py-4">
                    {product?.isVerify ? (
                      isAdmin ? (
                        <button className="px-4 py-2 bg-yellow-500 text-white rounded-md">
                          Verified
                        </button>
                      ) : (
                        <button className="px-4 py-2 bg-yellow-500 text-white rounded-md">
                          Yes
                        </button>
                      )
                    ) : isAdmin ? (
                      <button
                        onClick={() => handleVerificationUpdate(product._id)}
                        className="px-4 py-2 bg-red-500 text-white rounded-md"
                        disabled={loading} // Disable button when loading
                      >
                        Verify
                      </button>
                    ) : (
                      <button className="px-4 py-2 bg-red-500 text-white rounded-md">
                        No
                      </button>
                    )}
                  </td>
                  {!isAdmin && (
                    <td className="py-3 px-6">
                      {product?.isSoldout ? (
                        <button className="bg-red-500 text-white py-2 px-4 rounded-lg" disabled>
                          Closed
                        </button>
                      ) : (
                        <button
                          onClick={() => sellProduct(product._id)}
                          disabled={!product?.isVerify}
                          className={`py-2 px-4 rounded-lg ${product?.isVerify ? "bg-green text-white cursor-pointer" : "bg-gray-500 text-white cursor-not-allowed"}`}
                        >
                          Live
                        </button>
                      )}
                    </td>
                  )}
                  <td className="px-6 py-4 text-center flex items-center gap-3 mt-1">
                    <NavLink to="#" type="button" className="font-medium text-indigo-500">
                      <TiEyeOutline size={25} />
                    </NavLink>
                    {isAdmin ? (
                      <NavLink to={`/product/admin/update/${product._id}`} className="font-medium text-green">
                        <CiEdit size={25} />
                      </NavLink>
                    ) : (
                      <NavLink to={`/product/update/${product._id}`} className="font-medium text-green">
                        <CiEdit size={25} />
                      </NavLink>
                    )}
                    <button onClick={() => delProduct(product._id)} className="font-medium text-red-500">
                      <MdOutlineDeleteOutline size={25} />
                    </button>
                  </td>
                </>
              )}
              {isWon && (
                <td className="py-3 px-6">
                  {!product.paid ? (
                    <button
                      className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
                      onClick={() => onPayment(product?._id)}
                    >
                      Pay Now
                    </button>
                  ) : (
                    <button className="bg-yellow-500 text-white py-2 px-4 rounded-lg cursor-default">
                      Victory
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
