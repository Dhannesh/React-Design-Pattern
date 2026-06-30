import "./day3.css";
import Card from "./task/Card";
import Task from "./task/Task";
// import Modal from "./messy/Modal";
import Modal from "./with-pattern/Modal";
import AccordionDemo from "./with-pattern/accordion/AccordionDemo";
import { useState } from "react";
const Day3 = () => {
  // return (
  //   <div>
  //     <div className="flex flex-col items-center">
  //       <Modal
  //         title="Delete Account"
  //         body="Are you sure you want to delete your account?"
  //         primaryAction={<button>Delete</button>}
  //         secondaryAction={<button>Cancel</button>}
  //       />
  //     </div>
  //   </div>
  // );
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => {
    setIsOpen(false);
  };
  // return (
  //   <div className="flex flex-col items-center">
  //     <button onClick={() => setIsOpen(true)}>Open Modal</button>
  //     <Modal isOpen={isOpen} onClose={handleClose}>
  //       <Modal.Header>
  //         <h2>Welcome!</h2>
  //       </Modal.Header>
  //       <Modal.Body>
  //         <p>This is modal body</p>
  //         <AccordionDemo />
  //       </Modal.Body>
  //       <Modal.Footer>
  //         <button onClick={handleClose}>Cancel</button>
  //         <button>Do Action</button>
  //         <button>Help!</button>
  //       </Modal.Footer>
  //     </Modal>
  //   </div>
  // );
  // return <AccordionDemo />;
  return <Task />;
};
export default Day3;
