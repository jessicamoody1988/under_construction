import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-full flex justify-center items center">
      <Image
        src="/under_construction.png"
        alt="Under Construction"
        width={350}
        height={350}
        priority
      />
    </div>
  );
}
