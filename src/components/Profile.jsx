import React, { useState, useEffect } from "react";
import { useAlert, useUser } from "../hooks/Hooks";
import { Link } from "react-router-dom";
import authAPI from "../api/auth";

function Profile() {
  const { dispatchAlert } = useAlert();
  const { user, dispatchUser } = useUser();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const result = await authAPI.getCurrentUser();
        if (result.success) {
          setUserData(result.data);
        } else {
          // If token is invalid or expired, logout user
          authAPI.logout();
          dispatchUser({ type: "LOG_OUT" });
          dispatchAlert({
            type: "SHOW",
            payload: "Session expired. Please login again.",
            variant: "Warning"
          });
          window.location.href = "/login";
        }
      } catch (error) {
        dispatchAlert({
          type: "SHOW",
          payload: "Failed to load user data",
          variant: "Warning"
        });
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user, dispatchUser, dispatchAlert]);

  const handleLogout = () => {
    authAPI.logout();
    dispatchUser({ type: "LOG_OUT" });
    dispatchAlert({
      type: "SHOW",
      payload: "Logged out successfully",
      variant: "Success"
    });
  };

  if (loading) {
    return <div className="text-center py-8">Loading profile...</div>;
  }

  if (!userData) {
    return <div className="text-center py-8">Failed to load profile data</div>;
  }

  return (
    <div className="space-y-6 mt-5">
      <div className="text-center">
        <div className="h-24 w-24 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center">
          {userData.profile?.firstName && userData.profile?.lastName ? (
            <span className="text-2xl font-bold text-gray-600">
              {userData.profile.firstName[0]}{userData.profile.lastName[0]}
            </span>
          ) : (
            <span className="text-2xl font-bold text-gray-600">
              {userData.username[0]}
            </span>
          )}
        </div>
        <div className="flex justify-center gap-2 items-center">
          <p className="text-center font-semibold text-2xl">{userData.username}</p>
          <Link to="/profile/edit" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
            Edit Profile
          </Link>
        </div>
        <p className="text-gray-600 mt-2">{userData.email}</p>
        
        {userData.profile && (
          <div className="mt-4 text-left max-w-md mx-auto bg-gray-50 p-4 rounded-lg">
            {userData.profile.firstName && userData.profile.lastName && (
              <p className="font-medium">Name: {userData.profile.firstName} {userData.profile.lastName}</p>
            )}
            {userData.profile.phone && (
              <p className="font-medium">Phone: {userData.profile.phone}</p>
            )}
            {userData.profile.bio && (
              <p className="font-medium mt-2">Bio: {userData.profile.bio}</p>
            )}
          </div>
        )}
      </div>
      
      <div className="text-center">
        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
