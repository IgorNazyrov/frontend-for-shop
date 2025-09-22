"use client";

import { Product } from "@/types/productTypes";
import Image from "next/image";
import Reason from "../../../../../../public/image/Reason.png";
import styles from "./ProductSection.module.scss";
import { HeartOutlined, MessageFilled, StarFilled } from "@ant-design/icons";
import { priceWithDiscount } from "@/utils/priceWithDiscount";
import { Button } from "@/app/components/Button/Button";
import { useDispatch } from "react-redux";
import { toggleToFavorites } from "@/store/favoritesSlice";

export default function ProductSection({product}: {product: Product}) {
  const imageSrc =
    (product.images && product.images.length && product.images[0]) ||
    product.thumbnail ||
    Reason;
  const dispatch = useDispatch();

  return (
    <>
      <section>
        <Image
          loading="lazy"
          src={imageSrc}
          width={207}
          height={270}
          alt={product.title}
          className={styles.productLink}
        />
        <div>
          <h3>{product.title}</h3>
          <div className={styles.containerWithInfo}>
            <StarFilled className={styles.starIcon} />
            <span className={styles.infoAboutProduct}>{product.rating}</span>
            <MessageFilled className={styles.messageIcon} />
            <span className={styles.infoAboutProduct}>
              {product.reviewscount}
            </span>
          </div>
          <section>
            <h3>About product</h3>
            <button>Go to description</button>
            <div className={styles.containerForCharacteristic}>
              <span>Category</span>
              <span>{product.category ? product.category : 'Not specified'}</span>
            </div>
            <div className={styles.containerForCharacteristic}>
              <span>In stock</span>
              <span>{product.stock ? product.stock : 'Not specified'}</span>
            </div>
            <div className={styles.containerForCharacteristic}>
              <span>Model number</span>
              <span>{product.sku ? product.sku : 'Not specified'}</span>
            </div>
            <div className={styles.containerForCharacteristic}>
              <span>Height</span>
              <span>{product.dimensions?.height ? product.dimensions.height : 'Not specified'}</span>
            </div>
            <div className={styles.containerForCharacteristic}>
              <span>Width</span>
              <span>{product.dimensions?.width ? product.dimensions.width : 'Not specified'}</span>
            </div>
          </section>
        </div>
        <section>
          {(product.discountPercentage ?? 0) > 0 && (
            <>
              <del className={styles.priceWithoutDiscount}>
                {priceWithDiscount(
                  product.price,
                  product.discountPercentage ?? 0
                )}{" "}
                $
              </del>
              <span className={styles.discount}>
                -{Math.ceil(product.discountPercentage ?? 0)}%
              </span>
            </>
          )}
          <div>
            <Button>Add to cart</Button>
            <HeartOutlined
              className={styles.heartIcon}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                dispatch(toggleToFavorites(product));
              }}
            />
          </div>
        </section>
      </section>
      <section>
        <h3>Сharacteristics</h3>
        <div className={styles.containerForCharacteristic}>
          <span>Model number</span>
          <span>{product.sku ? product.sku : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Category</span>
          <span>{product.category ? product.category : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Brand</span>
          <span>{product.brand ? product.brand : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Weight</span>
          <span>{product.weight ? product.weight : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Width</span>
          <span>{product.dimensions?.width ? product.dimensions.width : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Height</span>
          <span>{product.dimensions?.height ? product.dimensions.height : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Depth</span>
          <span>{product.dimensions?.depth ? product.dimensions.depth : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Warranty information</span>
          <span>{product.warrantyInformation ? product.warrantyInformation : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Shipping information</span>
          <span>{product.shippingInformation ? product.shippingInformation : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Availability status</span>
          <span>{product.availabilityStatus ? product.availabilityStatus : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Return policy</span>
          <span>{product.returnPolicy ? product.returnPolicy : 'Not specified'}</span>
        </div>
        <div className={styles.containerForCharacteristic}>
          <span>Minimum order quanity</span>
          <span>{product.minimumOrderQuantity ? product.minimumOrderQuantity : 'Not specified'}</span>
        </div>
      </section>
    </>
  );
}
