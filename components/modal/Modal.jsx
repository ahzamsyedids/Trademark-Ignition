"use client";
import Form from "./Form";

const Modal = ({ modalOpen, closeModal }) => {
  if (!modalOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop/Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
      />
      <div className="relative z-10 w-full max-w-[600px]">
        <Form onClose={closeModal} />
      </div>
    </div>
  );
};

export default Modal;
