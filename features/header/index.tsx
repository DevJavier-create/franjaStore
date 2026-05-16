import Image from "next/image";
export default function Header() {
  return (
    <header className="w-full h-16  bg-black text-white flex items-center justify-center">
      <Image
        src="/logoFranjaStore.ico"
        width={40}
        height={40}
        alt="Logo de Franja Store"
        priority
      />
      <h1 className="text-4xl font-bold  ">Franja Store</h1>
    </header>
  );
}
