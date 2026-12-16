import React, { useEffect, useState } from "react";
import { Title } from "../../router";
import  axios from "../../utils/axisoInstance";

const Support = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get("/contact/messages", { withCredentials: true });
        const filteredMessages = response.data.filter(msg => !msg.replied); // Exclude replied messages
        setMessages(filteredMessages);
      } catch (error) {
        console.error("Error fetching messages:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const openReplyPopup = (message) => {
    setSelectedMessage(message);
    setReplyText(""); // Reset reply input
  };

  const closeReplyPopup = () => {
    setSelectedMessage(null);
  };

  const handleReplySubmit = async () => {
    if (!replyText.trim()) return alert("Reply message cannot be empty.");

    try {
      await axios.put(
        `/contact/messages/${selectedMessage._id}`,
        {
          replied: true,
          replyMessage: replyText,
        },
        {
          withCredentials: true,
        }
      );

      // Remove the replied message from the list immediately
      setMessages(prev => prev.filter(msg => msg._id !== selectedMessage._id));

      alert("Reply sent successfully!");
      closeReplyPopup();
    } catch (error) {
      console.error("Error sending reply:", error);
      alert("Failed to send reply.");
    }
  };

  return (
    <section className="p-6">
      <Title level={4} className="mb-4">Support Messages</Title>
      <div className="bg-white shadow-md rounded-lg p-6">
        {loading ? (
          <p>Loading messages...</p>
        ) : messages.length === 0 ? (
          <p>No messages found.</p>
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
                {messages.map((msg) => (
                  <tr key={msg._id} className="hover:bg-gray-50">
                    <td className="border p-3">{msg.name}</td>
                    <td className="border p-3">{msg.email}</td>
                    <td
                      className="border p-3 text-blue-500 cursor-pointer hover:underline"
                      onClick={() => openReplyPopup(msg)}
                    >
                      {msg.message}
                    </td>
                    <td className="border p-3">{new Date(msg.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reply Popup Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4">Reply to {selectedMessage.name}</h2>
            <p className="text-gray-600 mb-4">Message: {selectedMessage.message}</p>
            <textarea
              className="w-full p-2 border border-gray-300 rounded mb-4"
              rows="4"
              placeholder="Type your reply here..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            ></textarea>
            <div className="flex justify-end space-x-2">
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded"
                onClick={closeReplyPopup}
              >
                Cancel
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleReplySubmit}
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Support;
