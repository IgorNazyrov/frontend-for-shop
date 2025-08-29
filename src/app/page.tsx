import Navigation from "./(home)/components/Navigation/Navigation";
// import { FilterOutlined } from '@ant-design/icons'
import { getServerProducts } from "@/lib/api/serverProducts";
import { InfiniteScrollProducts } from "./components/InfiniteScrollProducts/InifiniteScrollProducts";
import { CheapAndTop } from "./(home)/components/CheapAndTop/CheapAndTop";

export default async function Home() {
  return (
    <>
      <Navigation />
      <CheapAndTop />
      <section>
        <h3>Latest arrivals</h3>
        <InfiniteScrollProducts query={getServerProducts}/>
      </section>
    </>
  );
}
