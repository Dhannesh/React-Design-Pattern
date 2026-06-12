import { useState } from "react";
import ErrorMessage from "../../common/ErrorMessage";
import LoadingSpinner from "../../common/LoadingSpinner";
import PostList from "../post/PostList";
import ProfileHeader from "../profile/ProfileHeader";

const UserProfilePresenter = ({
  user,
  posts,
  loading,
  error,
  onRetry,
  onUpdateUser,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const handleCancelEdit = () => {
    setIsEditing(false);
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio,
      });
    }
  };
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleSaveProfile = async () => {
    const result = await onUpdateUser(formData);
    if (result.success) setIsEditing(false);
  };
  if (loading) return <LoadingSpinner message="Loading user profile..." />;
  if (error)
    return (
      <ErrorMessage
        title="Oops! Something went wrong"
        message={error}
        onRetry={onRetry}
      />
    );
  return (
    <div className="user-profile">
      <ProfileHeader
        user={user}
        isEditing={isEditing}
        formData={formData}
        onStartEdit={() => setIsEditing(true)}
        onInputChange={handleInputChange}
        onCancelEdit={handleCancelEdit}
        onSaveProfile={handleSaveProfile}
      />
      <PostList posts={posts} />
    </div>
  );
};
export default UserProfilePresenter;
