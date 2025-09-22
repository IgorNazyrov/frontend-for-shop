import { getServerCategories } from "@/lib/api/serverProducts";
import ClientComponentForCategory from "./ClientComponentForCategory";

export default async function CategoryPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const categories = await getServerCategories();
  const categoriesNamesFromUrl = ((): string[] => {
    const param = searchParams?.categoriesNames

    if (!param) return []
    if (Array.isArray(param)) return param
    if (typeof param === 'string') return [param]

    return []
  })
  const productNameFromUrl = searchParams?.productName as string

  console.log(categoriesNamesFromUrl(), 'ad')
  return (
    <>
      <ClientComponentForCategory key={`${JSON.stringify(categoriesNamesFromUrl())}-${productNameFromUrl}`} categoriesForSelects={categories} categoriesForQuery={categoriesNamesFromUrl()} productName={productNameFromUrl} />
    </>
  );
}
