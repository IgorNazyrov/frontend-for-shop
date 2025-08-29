"use client"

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

const Header = () => {
  const favoritesCounter = useSelector((state: RootState) => state.favorites)
  const cartCounter = useSelector((state: RootState) => state.cart)

  return (
    <div className={styles.containerHeader}>
      <Link href={'/'} className={`${styles.logo} noLinkStyle`}>MARKET</Link>
      <SearchInput />
      <div className={styles.containerIcons}>
        <Link href={'/favorites'} className={`${styles.containerIcon} noLinkStyle`}>
          <HeartOutlined className="custom-icon" />
          {favoritesCounter.length > 0 ? (
            <span className={styles.countForCartHeart}>{favoritesCounter.length}</span>
          ) : ''}
        </Link>
        <Link href={'/cart'} className={`${styles.containerIcon} noLinkStyle`}>
          <ShoppingCartOutlined className="custom-icon" />
          {cartCounter.length > 0 ? (
            <span className={styles.countForCartHeart}>{cartCounter.length}</span>
          ) : ''}
        </Link>
        <Link href={'/myAccount'} className={styles.containerIcon}>
          <UserOutlined className="custom-icon" />
        </Link>
      </div>
    </div>
  );
};

export { Header };
