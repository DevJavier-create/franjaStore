import Image from "next/image";
import { PropCards } from "@/features/products/interface/card";

export function CardsProducts({ props }: PropCards) {
  return (
    <div>
      <div className="w-35 h-70 lg:w-70 lg:hover lg:scale-95 p-3 border shadow-gray-600 shadow-md text-sm gap-5 border-gray-500 rounded-md  flex flex-col justify-center items-center">
        <div className="flex flex-col flex-1 gap-5 justify-center items-center">
          <Image
            src={props.image}
            width={100}
            height={100}
            alt={props.imageName}
          />
          <p className="text-center">{props.name}</p>
        </div>

        <div>
          <p className="bg-black w-20 text-center text-white px-2 py-1 rounded-sm">
            $ {props.price}
          </p>
        </div>
      </div>
    </div>
  );
}
