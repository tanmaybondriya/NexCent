import Image from "next/image";

const logos = [
  "/Logo-1.png",
  "/Logo-2.png",
  "/Logo-3.png",
  "/Logo-4.png",
  "/Logo-5.png",
  "/Logo-6.png",
  "/Logo-7.png",
];

export default function ClientsSection() {
  return (
    <section className="bg-white">
      <div className="container flex flex-col items-center text-center gap-11 mt-5">
        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[36px] leading-[44px] font-semibold text-black">
            Our Clients
          </h2>
          <p className="text-grey text-sm md:text-base">
            We have been working with some Fortune 500+ clients
          </p>
        </div>

        {/* Logos */}
        <div className="flex flex-wrap items-center justify-center gap-1 md:gap-30">
          {logos.map((src, i) => (
            <div key={i} className="relative w-[48px] h-[48px]">
              <Image src={src} alt={`client-${i}`} width={48} height={48} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
