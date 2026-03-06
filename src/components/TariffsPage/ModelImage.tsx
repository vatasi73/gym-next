import Image from "next/image";

export function ModelImage() {
  return (
    <div className="relative h-[767px] w-full lg:w-[380px] max-[850px]:h-[537px] max-[450px]:h-[250px] max-[450px]:w-[124px] max-[375px]:h-[200px] max-[375px]:w-[99.2px]">
      <Image
        src="/images/man.png"
        alt="Fitness model"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
