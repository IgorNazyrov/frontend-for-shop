"use client";

import Link from "next/link";
import styles from "./Navigation.module.css";
import { useRef } from "react";

export default function Navigation() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const categories = [
    { name: "Electronics", href: "/category/electronics" },
    { name: "Cloth", href: "/category/cloth" },
    { name: "Home", href: "/category/home" },
    { name: "Automotive", href: "/category/automotive" },
    { name: "Baby", href: "/category/baby" },
    { name: "Furniture", href: "/category/furniture" },
  ];
  // const [isClient, setIsClient] = useState(false);
  
  const handleNavClick = (e: React.MouseEvent) => {
    // e.preventDefault()

    if (scrollRef.current) {
      const link = e.currentTarget as HTMLElement
      const container = scrollRef.current

      const linkRect = link.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()

      const elementCenter = linkRect.left + linkRect.width / 2
      const containerCenter = containerRect.left + containerRect.width / 2
      const scrollOffset = elementCenter - containerCenter

      container.scrollBy({
        left: scrollOffset,
        behavior: "smooth"
      })
    } 
  }

  // useEffect(() => {
  //   setIsClient(true);
  // }, []);



  // if (!isClient) {
  //   return (
  //     <div className={styles.navigationWrapper}>
  //       <div className={styles.simpleNavigation}>
  //         {categories.map((category) => (
  //           <Link
  //             key={category.name}
  //             href={category.href}
  //             className={styles.navLink}
  //           >
  //             {category.name}
  //           </Link>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className={styles.navigationWrapper}>
      <div className={styles.customSwiper} ref={scrollRef}>
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className={styles.navLink}
            onClick={(e) => handleNavClick(e)}
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
