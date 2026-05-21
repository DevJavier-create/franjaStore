import Image from "next/image";
import { PropCards } from "@/features/products/interface/card";

const WA_NUMBER = "573222738079";

export function CardsProducts({ props, priority }: PropCards) {
  const mensaje = `Hola, quiero más información sobre el producto: ${props.name} $${props.price}`;
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(mensaje)}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="w-35 text-black h-90 lg:h-80 lg:w-70 lg:hover lg:scale-95 p-5 border shadow-gray-600 shadow-md text-sm gap-5 border-gray-500 rounded-md flex flex-col justify-center items-center cursor-pointer"
    >
      <div className="flex bg-white flex-col flex-1 gap-5 justify-center items-center">
        <Image
          src={props.image}
          width={100}
          height={100}
          alt={props.imageName}
          className="object-cover"
          priority={priority}
          sizes="100px"
        />
        <p className="text-center text-title font-bold md:text-md lg:text-lg">
          {props.name}
        </p>
      </div>

      <div className="flex flex-col gap-2 items-center">
        <p className="bg-zinc-800 w-20 text-center text-white px-2 py-1 rounded-sm">
          $ {props.price}
        </p>
        <Image
          src="/whatsappicon1.png"
          width={30}
          height={30}
          alt="WhatsApp"
          className="object-cover"
        />
        <p className="font-semibold">¡Clic aqui!</p>
        <p>Contactanos</p>
      </div>
    </a>
  );
}
