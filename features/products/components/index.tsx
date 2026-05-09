import { CardsProducts } from "@/features/products/components/cards";
import { DataCards } from "@/features/products/data";
export function ProductsPage() {
  return (
    <div className="flex gap-5">
      {DataCards.map((data) => (
        <CardsProducts props={data} key={data.id} />
      ))}
    </div>
  );
}
