"use client"

import { useState } from "react";
import ModalWindow from "../components/Header/ModalWindow/ModalWindow";
import RegistrationForm from "./components/RegistrationForm/RegistrationForm";

export default function RegistrationPage () {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <ModalWindow isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
      <RegistrationForm onClose={() => setIsModalOpen(false)}/>
    </ModalWindow>
  )
}