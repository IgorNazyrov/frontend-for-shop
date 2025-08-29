import ClientComponentForCategory from "./ClientComponentForCategory";
import { getServerCategories } from "@/lib/api/serverProducts";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { CategoryName: string[] };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const categories = await getServerCategories();
  const categoryNameFromUrl = params.CategoryName
  const productNameFromUrl = searchParams?.productName as string
  console.log(categoryNameFromUrl)

  return (
    <>
      <ClientComponentForCategory categoriesForSelects={categories} categoriesForQuery={categoryNameFromUrl} productName={productNameFromUrl} />
    </>
  );
}
