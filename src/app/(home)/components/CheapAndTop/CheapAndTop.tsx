import { getServerCheapAndTopProducts } from "@/lib/api/serverProducts";
import { NotFullProduct } from "@/types/apiTypes";
import { ClientCheapAndTop } from "./ClientCheapAndTop";

export interface CheapAndTopProps {
  cheapProducts: NotFullProduct[], 
  topProducts: NotFullProduct[]
}

export async function CheapAndTop() {
  const data: CheapAndTopProps = await getServerCheapAndTopProducts(12);
  const cheapProducts = data.cheapProducts;
  const topProducts = data.topProducts;

  return (
    <ClientCheapAndTop cheapProducts={cheapProducts} topProducts={topProducts}/>
  )
}
