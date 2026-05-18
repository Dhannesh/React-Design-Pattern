import ErrorMessage from "../common/ErrorMessage";
import LoadingSpinner from "../common/LoadingSpinner";
import PostList from "./PostList";
import ProfileHeader from "./ProfileHeader";

const UserProfilePresenter = ({ user, posts, loading, error, onRetry, onUpdateUser }) => {
  const handleSaveProfile = async() =>{
const result = await onUpdateUser(formData);
if(result.success)
    setIsEditing(false);
  }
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
        onStartEdit={() => isEditing(true)}
        onSaveProfile={handleSaveProfile}
        onInputChange={}
        onCancelEdit={}
      />
      <PostList posts={posts} />
    </div>
  );
};
export default UserProfilePresenter;
