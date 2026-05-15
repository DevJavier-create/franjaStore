import { CardsProducts } from "@/features/products/components/cards";
import { DataCards } from "@/features/products/data";
export function ProductsPage() {
  return (
    <div>
      <h1 className="text-center mb-5 font-bold">Pantallas</h1>
      <div className="flex flex-wrap justify-center gap-5">
        {DataCards.map((data) => (
          <CardsProducts props={data} key={data.id} />
        ))}
      </div>
    </div>
  );
}
