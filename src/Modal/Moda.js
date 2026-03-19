import React from "react";
import Modal from "react-modal";
import "./Modal.css";
import '../component/ElegibilityCheck/indexEligibilityCheck.css'

Modal.setAppElement("#root");

function ModalWindow({ closeModal, children, spinner }) {
  const [modalIsOpen, setIsOpen] = React.useState(false);
  function openModal() {
    if (modalIsOpen === false) {
      setIsOpen(true);
    }
  }

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
  }
  openModal();
  function close() {
    setIsOpen(false);
    closeModal();
  }

  return (
    <div onClick={()=> {close()}}>
      <Modal
        isOpen={modalIsOpen}
        onAfterOpen={afterOpenModal}
        onRequestClose={close}
        // onClick={close}
        contentLabel=""
        className="Modal"
      >
        <div className="children">{children ? children : ""}</div>
        {spinner ? <div className="spinner_Modal">{spinner}</div> : ""}
      </Modal>
    </div>
  );
}

export default ModalWindow;
