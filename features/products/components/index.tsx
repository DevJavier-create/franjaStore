import { CardsProducts } from "@/features/products/components/cards";
import { DataCards } from "@/features/products/data";
export function ProductsPage() {
  return (
    <div>
      <p className="text-center text-black text-md font-semibold lg:text-lg  mb-5 ">
        ¡ Pantallas streaming disponibles{" "}
        <span className="font-bold text-yellow-500">X 30 días </span> !
      </p>
      <div className="flex flex-wrap justify-center gap-5">
        {DataCards.map((data, index) => (
          <CardsProducts props={data} key={data.id} priority={index < 6} />
        ))}
      </div>
    </div>
  );
}
