import "./day2.css";
import Counter from "./state-ref/components/Counter";
import AutoFocusInput from "./state-ref/components/AutoFocusInput";
import CounterWithRef from "./state-ref/components/CounterWithRef";
import FeedbackForm from "./messy-way/FeedbackForm";
import ControlledFeedbackForm from "./controlled/ControlledFeedbackForm";
import ControlledFeedbackWithRef from "./controlled/ControlledFeedbackWithRef";
import UncontrolledFeedbackForm from "./uncontrolled/UncontrolledFeedbackForm copy";
import UncontrolledFormNoRef from "./uncontrolled/UncontrolledFormNoRef";
import ContactUsControlled from "./task/ContactUsControlled";
import ContactUsUncontrolled from "./task/ContactUsUncontrolled";
import ContactUsUncontrolledNoRef from "./task/ContactUsUncontrolledNoRef";
const Day2 = () => {
  return (
    <div className="flex flex-col items-center">
      {/* <Counter />
      <AutoFocusInput />
      <CounterWithRef /> */}
      {/* <FeedbackForm /> */}
      <ControlledFeedbackForm />
      {/* <ControlledFeedbackWithRef /> */}
      {/* <UncontrolledFeedbackForm /> */}
      {/* <UncontrolledFormNoRef /> */}
      {/* <ContactUsControlled /> */}
      {/* <ContactUsUncontrolled /> */}
      {/* <ContactUsUncontrolledNoRef /> */}
    </div>
  );
};
export default Day2;
