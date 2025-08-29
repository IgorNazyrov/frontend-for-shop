"use client";

import { NotFullProduct } from "@/types/apiTypes";
import { priceWithDiscount } from "@/utils/priceWithDiscount";
import Image from "next/image";
import Link from "next/link";
import Reason from "../../../../public/image/Reason.png";
import styles from "./ProductCard.module.css";
import { forwardRef } from "react";
import { HeartOutlined, StarFilled, MessageFilled } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { toggleToFavorites } from "@/store/favoritesSlice";

interface ProductCardProps {
  product: NotFullProduct;
}

const ProductCard = forwardRef<HTMLAnchorElement, ProductCardProps>(
  ({ product }: ProductCardProps, ref) => {
    const dispatch = useDispatch();
    const imageSrc =
      (product.product_images && product.product_images.length && product.product_images[0]) ||
      product.product_thumbnail ||
      Reason;

    return (
      <Link className="noLinkStyle" href={`/products/${product.product_id}`} ref={ref}>
        <article className={styles.containerProductCard}>
          <HeartOutlined
            className={styles.heartIcon}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              dispatch(toggleToFavorites(product));
            }}
          />
          <Image
            loading="lazy"
            src={imageSrc}
            width={207}
            height={270}
            alt={product.product_title}
            className={styles.productLink}
          />
          <div className={styles.content}>
            <div className={styles.prices}>
              <span className={styles.priceWithdiscount}>
                {Number(product.product_price).toFixed(2)}$
              </span>
              {parseInt(product.product_discount_percentage ?? '0') > 0 && (
                <>
                  <del className={styles.priceWithoutDiscount}>
                    {priceWithDiscount(
                      product.product_price,
                      parseInt(product.product_discount_percentage ?? '0')
                    )}{" "}
                    $
                  </del>
                  <span className={styles.discount}>
                    -{Math.ceil(parseInt(product.product_discount_percentage ?? '0'))}%
                  </span>
                </>
              )}
            </div>

            <h3 className={styles.title}>{product.product_title}</h3>

            <div className={styles.containerWithInfo}>
              <StarFilled className={styles.starIcon}/>
              <span className={styles.infoAboutProduct}>{product.product_rating}</span>
              <MessageFilled className={styles.messageIcon}/>
              <span className={styles.infoAboutProduct}>{product.reviewscount}</span>
            </div>
            {/* <Button
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.preventDefault();
                dispatch(addToCart(product));
              }}
            >
              В корзину
            </Button> */}
          </div>
        </article>
      </Link>
    );
  }
);

ProductCard.displayName = "ProductCard";

export { ProductCard };
