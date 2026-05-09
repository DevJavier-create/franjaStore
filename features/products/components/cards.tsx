import Image from "next/image";
import { PropCards } from "@/features/products/interface/card";

export function CardsProducts({ props }: PropCards) {
  return (
    <div>
      <div className="border gap-5 border-gray-500 rounded-md p-5 flex flex-col justify-center items-center">
        <Image
          src={props.image}
          width={100}
          height={400}
          alt={props.imageName}
        />
        <div>
          <p>{props.name}</p>
          <p className="bg-black text-white px-2 py-1 rounded-sm">
            $ {props.price}
          </p>
        </div>
      </div>
    </div>
  );
}
