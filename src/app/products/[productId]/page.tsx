import { getServerProductById } from "@/lib/api/serverProducts"
import ProductSection from "./components/ProductSection/ProductSection"
import { ReviewsSection } from "./components/ReviewsSection/ReviewsSection"

export default async function ProductByIdPage ({
  params,
}: {
  params: { productId: string }
}) {
  const productId = params.productId
  const product = await getServerProductById(Number(productId))

  return (
    <>
      <ProductSection product={product}/>
      <ReviewsSection product={product}/>
    </>
  )
}