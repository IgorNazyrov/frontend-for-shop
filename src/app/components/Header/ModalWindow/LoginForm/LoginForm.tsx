"use client";

import { useActionState, useEffect } from "react";
import styles from "./LoginForm.module.css";
import { useRouter } from "next/navigation";
import { postServerUserLogin } from "@/lib/api/serverUsers";

export interface LoginState {
  message: string;
  succes: boolean;
}

export default function LoginForm({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(
    postServerUserLogin,
    {
      message: "",
      succes: false,
    }
  );

  useEffect(() => {
    if (state?.succes) {
      onClose();
      router.refresh();
    }
  }, [state, formAction, router]);

  const handleRegistered = () => {
    router.push("/registration");
  };

  return (
    <form action={formAction} className={styles.form}>
      <h2 className={styles.title}>Login</h2>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          type="email"
          name="email"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="password" className={styles.label}>
          Password
        </label>
        <input
          type="password"
          name="password"
          className={styles.input}
          required
        />
      </div>

      {state?.message && (
        <p
          className={state.succes ? styles.successMessage : styles.errorMessage}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isPending}
      >
        {isPending ? "Login..." : "Login"}
      </button>

      <button
        type="button"
        onClick={handleRegistered}
        className={styles.submitButton}
      >
        Registered
      </button>
    </form>
  );
}
