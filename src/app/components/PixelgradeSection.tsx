import Image from "next/image";

export default function PixelgradeSection() {
  return (
    <section className="section bg-[--color-n-silver]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
          {/* LEFT IMAGE */}
          <div className="flex-1 flex justify-center">
            <Image
              src="/Frame 35.png"
              alt="Pixelgrade Illustration"
              width={400}
              height={400}
              className="object-contain"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1 max-w-full">
            <h2 className="mb-4">
              The unseen of spending three years at Pixelgrade
            </h2>

            <p className="mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
              amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
              Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
              tristique iaculis.
            </p>

            <button className="btn-primary">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}
