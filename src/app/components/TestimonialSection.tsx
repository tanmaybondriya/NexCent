import Image from "next/image";

const logos = [
  "/Logo (14).png",
  "/Logo (15).png",
  "/Logo (16).png",
  "/Logo (17).png",
  "/Logo (18).png",
  "/Logo (19).png",
];

export default function TestimonialSection() {
  return (
    <section className="section bg-[var(--color-silver)]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* LEFT IMAGE */}
          <div className="flex-1 flex justify-center ">
            <Image
              src="/image 9.png"
              alt="Tesla"
              width={300}
              height={300}
              className="rounded-lg object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-[2]  max-w-2xl">
            {/* TEXT */}
            <p className="mb-6 ">
              Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
              lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu
              enim metus. Vivamus sed libero ornare, tristique quam in, gravida
              enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet
              elit at ligula molestie, nec molestie mi blandit. Suspendisse
              cursus tellus sed augue ultrices, quis tristique nulla sodales.
              Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse
              potenti. Quisque malesuada enim sapien, vitae placerat ante
              feugiat eget. Quisque vulputate odio neque, eget efficitur libero
              condimentum id. Curabitur id nibh id sem dignissim finibus ac sit
              amet magna.
            </p>

            {/* NAME */}
            <h3 className="text-primary mb-1">Tim Smith</h3>

            {/* ROLE */}
            <p className="mb-6">British Dragon Boat Racing Association</p>

            {/* LOGOS + CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              {/* LOGOS */}
              <div className="flex items-center gap-12 flex-wrap">
                {logos.map((logo, i) => (
                  <Image
                    key={i}
                    src={logo}
                    alt=""
                    width={40}
                    height={40}
                    className="object-contain opacity-70"
                  />
                ))}
              </div>

              {/* CTA */}
              <a
                href="#"
                className="text-primary font-medium flex items-center gap-2"
              >
                Meet all customers →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
