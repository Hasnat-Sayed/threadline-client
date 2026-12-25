import UserMyPostsPage from "../../dashboard/my-posts/page";

export const metadata = { title: "My Posts" };

// Same My Posts page: backend token dekhe nijer post gulo-i dey
const AuthorMyPostsPage = () => {
  return <UserMyPostsPage />;
};

export default AuthorMyPostsPage;
