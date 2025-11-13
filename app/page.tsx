import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen w-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Image className="w-full h-screen object-cover"
        src="/imagen.jpg"
        width={1920}
        height={1080}
        alt="imagen.jpg"
       
      />
    </div>
  );
}
