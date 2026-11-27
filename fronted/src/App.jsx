import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
// The backend API address
const API_URL = "http://localhost:5000/api/users";
function App() {
  // Form state
  const [userName, setUserName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  // List of users received from the backend
  const [users, setUsers] = useState([]);
  // null means we are adding a new user.
  // A number means we are editing that user's ID.
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  // GET - Fetch all users
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
      setMessage(
        error.response?.data?.message || "Unable to fetch users"
      );
    }
  };
  // Run once when the component first loads
  useEffect(() => {
    fetchUsers();
  }, []);
  // POST - Add a user; PUT - Update a user
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const userData = {
      userName,
      contactNumber,
      address
    };
    try {
      if (editId === null) {
        const response = await axios.post(API_URL, userData);
        setMessage(response.data.message);
      } else {
        const response = await axios.put(
          `${API_URL}/${editId}`,
          userData
        );
        setMessage(response.data.message);
      }
      // Clear the form after a successful request
      setUserName("");
      setContactNumber("");
      setAddress("");
      setEditId(null);
      // Get the latest list from the backend
      await fetchUsers();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
 };
  // Fill the form with the selected user's details
  const handleEdit = (user) => {
    setUserName(user.userName);
    setContactNumber(user.contactNumber);
    setAddress(user.address);
    setEditId(user.id);
    setMessage("");
  };
  // DELETE - Remove a user
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!confirmDelete) {
      return;
    }
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      setMessage(response.data.message);
      // Refresh the table
      await fetchUsers();
      // Clear the form if this was the user being edited
      if (editId === id) {
        setUserName("");
        setContactNumber("");
        setAddress("");
        setEditId(null);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Delete failed"
      );
    }
  };
  // Cancel editing and clear the form
  const handleCancel = () => {
    setUserName("");
    setContactNumber("");
    setAddress("");
    setEditId(null);
    setMessage("");
  };
  return (
    <div className="container">
      <h1>User Management System</h1>
      <p className="subtitle">
      </p>
      <div className="form-container">
        <h2>
          {editId === null ? "Add New User" : "Update User"}
        </h2>
        <form onSubmit={handleSubmit}>
          <label>User Name</label>
          <input
            type="text"
            placeholder="Enter user name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <label>Contact Number</label>
          <input
            type="text"
            placeholder="Enter contact number"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            required

          />
          <label>Address</label>
          <textarea
            placeholder="Enter address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : editId === null
                ? "Add User"
                : "Update User"}
          </button>
          {editId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </form>
        {message && <p className="message">{message}</p>}
      </div>
      <div className="table-container">
        <h2>All Users</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User Name</th>
              <th>Contact Number</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5">No users found</td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.userName}</td>
                  <td>{user.contactNumber}</td>
                  <td>{user.address}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default App;
