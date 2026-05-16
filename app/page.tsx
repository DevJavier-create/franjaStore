import { ProductsPage } from "@/features/products/components";
import Header from "@/features/header";
export default function Home() {
  return (
    <div>
      <div className="flex flex-col bg-white gap-5">
        <Header />
        <ProductsPage />
      </div>
    </div>
  );
}
