import "./day1.css";
import UserProfile from "./messy-way/UserProfile";
import ProductListContainer from "./task/components/ProductListContainer";
import UserProfileContainer from "./with-pattern/components/profile/UserProfileContainer";

const Day1 = () => {
  // return <UserProfile userId={1}/>
  //   return <UserProfileContainer userId={2} />;
  return <ProductListContainer />;
};
export default Day1;
