import Image from "next/image";

export default function FooterDesignSection() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
          {/* LEFT IMAGE */}
          <div className="flex-1 flex justify-center">
            <Image
              src="/pana.png"
              alt="Footer Design Illustration"
              width={420}
              height={420}
              className="object-contain"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1 max-w-[520px]">
            <h2 className="mb-4">How to design your site footer like we did</h2>

            <p className="mb-6">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at
              scelerisque elit erat a magna. Donec quis erat at libero ultrices
              mollis. In hac habitasse platea dictumst.
            </p>

            <button className="btn-primary">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}
