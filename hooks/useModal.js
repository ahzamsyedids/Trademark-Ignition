"use client";
import { useState } from "react";

const useModal = (initialState = false) => {
  const [modalOpen, setModalOpen] = useState(initialState);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);
  const toggleModal = () => setModalOpen((prev) => !prev);

  return { modalOpen, openModal, closeModal, toggleModal };
};

export default useModal;
