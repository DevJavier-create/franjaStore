import { ProductsPage } from "@/features/products/components";
import Header from "@/features/header";
export default function Home() {
  return (
    <div>
      <div className="flex flex-col gap-5">
        <Header />
        <ProductsPage />
      </div>
    </div>
  );
}
