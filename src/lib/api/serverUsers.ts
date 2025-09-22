"use server"

import { LoginState } from "@/app/components/Header/ModalWindow/LoginForm/LoginForm";
import { apiClient } from "./server";

export async function getServerUserData() {
  try {
    const responce = await apiClient("userData", "GET")
    return responce
  } catch (error) {
    console.error("Fetch error user data: ", error);
    return [];
  }
}

export async function postServerUserLogin(prevState: LoginState, formData: FormData) {
  const email = formData.get('1_email') as string
  const password = formData.get('1_password') as string
  
  if (!email || !password) {
    return { message: 'All fields are required', success: false };
  }

  try {
    const jsonBody = JSON.stringify({
      email: email,
      password: password
    })

    const responce = await apiClient("login", "POST", {}, {}, jsonBody)
    return responce
  } catch (error) {
    console.error("POST error user login: ", error)
  }
}

export async function postServerUserRegister(prevState: LoginState, formData: FormData) {
  const email = formData.get('email') as string
  const userName = formData.get('userName') as string
  const password = formData.get('password') as string

  if (!email || !userName || !password) {
    return { message: 'All fields are required', success: false };
  }

  try {
    const responce = await apiClient("userData", 'POST', {}, {}, JSON.stringify({email, userName, password}))
    const data = await responce.json()

    if (!responce.ok) {
      return {
        message: data.error || 'Login failed',
        success: false
      }
    }
  } catch (error) {
    console.error("POST error user register:", error)
  }
}