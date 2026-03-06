import Image from "next/image";

export function CheckboxMark() {
  return (
    <Image
      src="/images/accept.svg"
      alt=""
      width={21}
      height={15}
      className="pointer-events-none select-none h-[15px] w-[21px] object-contain"
      draggable={false}
    />
  );
}
