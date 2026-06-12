// import UserProfile from "./day-01/messy-way/UserProfile";
// import "./App.css";
import ProductListContainer from "./day-01/task/components/ProductListContainer";
import UserProfileContainer from "./day-01/with-pattern/components/profile/UserProfileContainer";
import ControlledFeedbackForm from "./day2/controlled/ControlledFeedbackForm";
import ControlledFeedbackWithRef from "./day2/uncontrolled/UncontrolledFormNoRef";
import FeedbackForm from "./day2/messy-way/FeedbackForm";
import AutoFocusInput from "./day2/state-ref/components/AutoFocusInput";
import Counter from "./day2/state-ref/components/Counter";
import CounterWithRef from "./day2/state-ref/components/CounterWithRef";
import UncontrolledFeedbackForm from "./day2/uncontrolled/UncontrolledFormNoRef";
import UncontrolledFormNoRef from "./day2/uncontrolled/UncontrolledFormNoRef";
import ContactUs from "./day2/task/ContactUsControlled";
import ContactUsControlled from "./day2/task/ContactUsControlled";
import ContactUsUncontrolled from "./day2/task/ContactUsUncontrolled";
import ContactUsUncontrolledNoRef from "./day2/task/ContactUsUncontrolledNoRef";
const App = () => {
  // return <UserProfile userId={1} />;
  // return <UserProfileContainer userId={2} />;
  // return <ProductListContainer />;
  // return (
  //   <return>
  //     <Counter />;
  //     <AutoFocusInput />
  //   </>
  // );
  // return (
  //   <>
  //     <Counter />;
  //     <AutoFocusInput />
  //     <CounterWithRef />
  //   </>   );
  // return <FeedbackForm />;
  // return <ControlledFeedbackForm />;
  // return <ControlledFeedbackWithRef />;
  // return <UncontrolledFeedbackForm/>
  // return <UncontrolledFormNoRef />;
  // return <ContactUsControlled/>
  // return <ContactUsUncontrolled />;
  return <ContactUsUncontrolledNoRef/>
};
export default App;
