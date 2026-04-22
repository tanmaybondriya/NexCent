import Image from "next/image";

const stats = [
  {
    icon: "/Icon-1.png",
    value: "2,245,341",
    label: "Members",
  },
  {
    icon: "/Icon-2.png",
    value: "46,328",
    label: "Clubs",
  },
  {
    icon: "/Icon-3.png",
    value: "828,867",
    label: "Event Bookings",
  },
  {
    icon: "/Icon-4.png",
    value: "1,926,436",
    label: "Payments",
  },
];

export default function StatsSection() {
  return (
    <section className="section  bg-[var(--color-silver)]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* LEFT TEXT */}
          <div className="flex-1 max-w-[420px]">
            <h2 className="mb-3">
              Helping a local <br />
              <span className="text-primary">business reinvent itself</span>
            </h2>

            <p>We reached here with our hard work and dedication</p>
          </div>

          {/* RIGHT STATS */}
          <div className="flex-1 grid grid-cols-2 gap-8">
            {stats.map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <Image src={item.icon} alt="" width={32} height={32} />

                <div>
                  <h3 className="text-lg font-semibold">{item.value}</h3>
                  <p className="text-sm">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
