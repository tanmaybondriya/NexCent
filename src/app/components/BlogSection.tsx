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
          <p className="text-grey leading-6 max-w-2xl text-center  mx-auto">
            The Nextcent blog is the best place to read about the latest
            membership insights, trends and more. See who's joining the
            community, read about how our community are increasing their
            membership income and lot's more.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <div key={i} className="pb-24 md:pb-0">
              {/* IMAGE is the positioning parent */}
              <div className="relative w-full h-[280px]">
                <Image
                  src={blog.image}
                  alt=""
                  fill
                  className="rounded-lg object-cover"
                />

                {/* OVERLAY CARD — positioned relative to image bottom */}
                <div className="absolute min-h-[160px] left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 w-[85%] bg-[var(--color-silver)] shadow-lg rounded-lg p-5 text-center flex flex-col gap-3 z-10">
                  <h4
                    className="text-grey text-sm font-semibold line-clamp-3"
                    style={{ color: "var(--color-grey)" }}
                  >
                    {blog.title}
                  </h4>
                  <a
                    href="#"
                    className="text-primary text-sm font-medium flex items-center justify-center gap-2"
                  >
                    Readmore →
                  </a>
                </div>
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
