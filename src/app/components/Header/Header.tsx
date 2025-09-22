"use client";

import Link from "next/link";
import SearchInput from "../SearchInput/SearchInput";
import styles from "./Header.module.css";
import {
  ShoppingCartOutlined,
  UserOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { NotFullUser } from "@/types/userTypes";
import { useState } from "react";
import LoginForm from "./ModalWindow/LoginForm/LoginForm";
import { Button } from "../Button/Button";
import ModalWindow from "./ModalWindow/ModalWindow";

const Header = ({ user }: { user: NotFullUser }) => {
  const favoritesCounter = useSelector((state: RootState) => state.favorites);
  const cartCounter = useSelector((state: RootState) => state.cart);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className={styles.containerHeader}>
        <Link href={"/"} className={`${styles.logo} noLinkStyle`}>
          MARKET
        </Link>
        <SearchInput />
        <div className={styles.containerIcons}>
          <Link
            href={"/favorites"}
            className={`${styles.containerIcon} noLinkStyle`}
          >
            <HeartOutlined className={styles.headerIcon} />
            <span className={styles.iconSpan}>Favorites</span>
            {favoritesCounter.length > 0 ? (
              <span className={styles.countForCartHeart}>
                {favoritesCounter.length}
              </span>
            ) : (
              ""
            )}
          </Link>
          <Link
            href={"/cart"}
            className={`${styles.containerIcon} noLinkStyle`}
          >
            <ShoppingCartOutlined className={styles.headerIcon} />
            <span className={styles.iconSpan}>Cart</span>
            {cartCounter.length > 0 ? (
              <span className={styles.countForCartHeart}>
                {cartCounter.length}
              </span>
            ) : (
              ""
            )}
          </Link>
          <div className={styles.userMenuContainer}>
            {/* Элемент, при наведении на который показывается меню */}
            <Link
              href={user ? "/myAccount" : "/"}
              className={styles.containerIcon}
            >
              <UserOutlined className={styles.headerIcon} />
              <span className={styles.iconSpan}>{user?.userName || "Login"}</span>
            </Link>

            {/* Выпадающее меню */}
            <div className={styles.dropdownMenu}>
              <div className={styles.dropdownContent}>
                <p className={styles.dropdownHint}>
                  Login to shop, track orders. Once logged in, you will be able
                  to list your products.
                </p>
                <Button onClick={() => setIsModalOpen(true)}>
                  Login or register
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ModalWindow isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <LoginForm onClose={() => setIsModalOpen(false)} />
      </ModalWindow>
    </>
  );
};

export { Header };
