import Image from "next/image";

const blogs = [
  {
    image: "/image 18.png",
    title: "Creating Streamlined Safeguarding Processes with OneRen",
  },
  {
    image: "/image 19.png",
    title:
      "What are your safeguarding responsibilities and how can you manage them?",
  },
  {
    image: "/image 20.png",
    title: "Revamping the Membership Model with Triathlon Australia",
  },
];

export default function BlogSection() {
  return (
    <section className="section bg-white shadow shadow-md">
      <div className="container">
        {/* HEADER */}
        <div className="text-center w-full mb-16 ">
          <h2 className="mb-4">Caring is the new marketing</h2>
          <p className="text-grey leading-6 max-w-155 text-center  mx-auto">
            The Nextcent blog is the best place to read about the latest
            membership insights, trends and more. See who's joining the
            community, read about how our community are increasing their
            membership income and lot's more.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <div key={i} className="relative">
              {/* IMAGE */}
              <Image
                src={blog.image}
                alt=""
                width={400}
                height={300}
                className="rounded-lg object-cover"
              />

              {/* OVERLAY CARD */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-10 w-[85%] bg-white shadow-card rounded-lg p-6 text-center">
                <h3 className="mb-3 text-base font-semibold">{blog.title}</h3>

                <a
                  href="#"
                  className="text-primary font-medium flex items-center justify-center gap-2"
                >
                  Readmore →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* spacing for overlay */}
        <div className="h-16" />
      </div>
    </section>
  );
}
