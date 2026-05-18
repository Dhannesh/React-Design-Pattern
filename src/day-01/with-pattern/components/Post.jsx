const Post = ({ post }) => {
  return (
    <div key={post.id} className="post-card">
      <h3>{post.title}</h3>
      <p>{post.content.substring(0, 30)}...</p>
      <span className="post-data">
        {new Date(post.createdAt).toLocaleDateString()}
      </span>
    </div>
  );
};
export default Post;
