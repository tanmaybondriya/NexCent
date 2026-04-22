import Image from "next/image";

const cards = [
  {
    title: "Membership Organisations",
    desc: "Our membership management software provides full automation of membership renewals and payments",
    icon: "/Icon5.png",
  },
  {
    title: "National Associations",
    desc: "Our membership management software provides full automation of membership renewals and payments",
    icon: "/Group-1.png",
  },
  {
    title: "Clubs And Groups",
    desc: "Our membership management software provides full automation of membership renewals and payments",
    icon: "/Group-2.png",
  },
];

export default function CommunityCards() {
  return (
    <section className="bg-white">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-[--color-bg-card] rounded-xl shadow-sm p-8 text-center"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-[56px] h-[56px] bg-[--color-tint-5] rounded-2xl flex items-center justify-center">
                  <Image src={card.icon} alt="" width={45} height={38} />
                </div>
              </div>

              {/* Title */}
              <h3 className="mb-3">{card.title}</h3>

              {/* Description */}
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
