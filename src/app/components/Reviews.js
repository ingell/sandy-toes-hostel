import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="container mx-auto px-4 py-8 ">
      <div className="flex flex-col items-center gap-8 text-center">
        <a>Our guests rate us 9.2/10</a>
        <div className="flex items-center flex-row gap-3">
          <Image
            src="/images/hostelw.png"
            alt="hostelworld"
            width={64}
            height={64}
            className="object-cover"
          />
          <Image
            src="/images/booking.png"
            alt="hostelworld"
            width={64}
            height={64}
            className="object-cover"
          />
        </div>
        <div className="flex flex-row items-center gap-4">
          <h1 className="text-8xl italic text-gray-300">"</h1>
          <a className="text-sm italic">
            I had the absolute best time here. The accommodations are spacious
            and clean, and the staff are incredibly friendly. Definitely a
            social vibe, and youre a short walk from anything you could need.
          </a>
        </div>
      </div>
    </section>
  );
}
