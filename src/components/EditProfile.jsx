import React, { useState, useEffect } from "react";
import { useAlert, useUser } from "../hooks/Hooks";
import { Link } from "react-router-dom";
import authAPI from "../api/auth";

function EditProfile() {
  const { dispatchAlert } = useAlert();
  const { user, dispatchUser } = useUser();
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    bio: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        firstName: user.profile?.firstName || "",
        lastName: user.profile?.lastName || "",
        bio: user.profile?.bio || "",
        phone: user.profile?.phone || ""
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await authAPI.updateProfile(formData);
      
      if (result.success) {
        dispatchUser({ type: "LOG_IN", payload: result.data });
        dispatchAlert({
          type: "SHOW",
          payload: "Profile updated successfully!",
          variant: "Success"
        });
        // Redirect to profile page
        window.location.href = "/profile";
      } else {
        dispatchAlert({
          type: "SHOW",
          payload: result.error || "Failed to update profile",
          variant: "Warning"
        });
      }
    } catch (error) {
      dispatchAlert({
        type: "SHOW",
        payload: error.message || "An error occurred",
        variant: "Warning"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    dispatchUser({ type: "LOG_OUT" });
    dispatchAlert({
      type: "SHOW",
      payload: "Logged out successfully",
      variant: "Success"
    });
  };

  if (!user) {
    return <div>Please login to edit your profile</div>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bio
          </label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-purple-700 text-white rounded-md hover:bg-purple-800 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
          
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
          >
            Logout
          </button>
        </div>
      </form>

      <div className="mt-6">
        <Link to="/profile" className="text-purple-600 hover:text-purple-800">
          ← Back to Profile
        </Link>
      </div>
    </div>
  );
}

export default EditProfile;