import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authcontext";
import API from "../services/api";
import "./profile.css";

function Profile() {
  const { user, login, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await API.put("/auth/profile", formData);

      const updatedUser = response.data.user || response.data;

      login(updatedUser, token);

      setMessage("Profile updated successfully!");
      setMessageType("success");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update profile"
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-heading">
          <div className="profile-avatar">
            {formData.name.charAt(0).toUpperCase()}
          </div>
          <h1>My Profile</h1>
          <p>Manage your account information.</p>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {message && (
            <div className={`profile-message ${messageType}`}>
              {message}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>

        <button
          className="profile-dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Profile;