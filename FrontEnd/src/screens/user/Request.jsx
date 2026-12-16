import React, { useEffect, useState } from "react";
import { Title } from "../../router";
import  axios from "../../utils/axisoInstance";

const Request = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReply, setSelectedReply] = useState(null);
  const [userEmail, setUserEmail] = useState(""); // Store logged-in user's email

  useEffect(() => {
    const fetchUserAndRequests = async () => {
      try {
        // Fetch logged-in user details
        const userResponse = await axios.get("/users/getuser", { withCredentials: true });
        const email = userResponse.data.email;
        setUserEmail(email);

        // Fetch all messages
        const requestsResponse = await axios.get("/contact/messages/user", { withCredentials: true });

        // Filter messages by logged-in user's email
        const filteredRequests = requestsResponse.data.filter(req => req.email === email);
        setRequests(filteredRequests);
      } catch (error) {
        console.error("Error fetching user details or requests:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndRequests();
  }, []);

  const openReplyPopup = (replyMessage) => {
    setSelectedReply(replyMessage);
  };

  const closeReplyPopup = () => {
    setSelectedReply(null);
  };

  return (
    <section className="p-6">
      <Title level={4} className="mb-4">Requests List</Title>
      <div className="bg-white shadow-md rounded-lg p-6">
        {loading ? (
          <p>Loading requests...</p>
        ) : requests.length === 0 ? (
          <p>No requests found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3">Name</th>
                  <th className="border p-3">Email</th>
                  <th className="border p-3">Message</th>
                  <th className="border p-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req._id} className="hover:bg-gray-50">
                    <td className="border p-3">{req.name}</td>
                    <td className="border p-3">{req.email}</td>
                    <td className="border p-3">
                      {req.replied ? (
                        <span
                          className="text-blue-500 cursor-pointer hover:underline"
                          onClick={() => openReplyPopup(req.replyMessage)}
                        >
                          {req.message}
                        </span>
                      ) : (
                        <span>{req.message}</span>
                      )}
                    </td>
                    <td className="border p-3">{new Date(req.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reply Popup Modal */}
      {selectedReply && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4">Reply</h2>
            <p className="text-gray-600 mb-4">{selectedReply}</p>
            <div className="flex justify-end">
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded"
                onClick={closeReplyPopup}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Request;