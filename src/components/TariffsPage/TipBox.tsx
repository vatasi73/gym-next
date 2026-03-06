import Image from "next/image";

export function TipBox() {
  return (
    <div className="mb-[30px] mt-5 max-[501px]:mt-[10px] max-[375px]:mt-[8px] max-[501px]:mb-[24px] max-[375px]:mb-[16px]">
      <div className="relative flex min-h-[78px] w-full max-w-[499px] items-center rounded-[20px] bg-[#2D3233] px-5 py-[18px] max-[501px]:p-[14px_35.85px_14px_40.15px] max-[375px]:p-[14px_29.85px_14px_40.15px]">
        <Image
          src="/images/!.svg"
          alt="!"
          width={4}
          height={18}
          className="absolute left-[30px] top-5 h-[18px] w-1 object-contain max-[501px]:left-[20px]"
        />
        <p className="pl-[32px] text-base font-normal leading-[1.3] tracking-normal text-white max-[501px]:text-[12px] max-[501px]:pl-0">
          Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
          результат, чем за 1 месяц
        </p>
      </div>
    </div>
  );
}
