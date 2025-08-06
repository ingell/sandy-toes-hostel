import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full hero-section overflow-hidden bg-black">
      <Image
        src="/images/hero.jpg"
        fill
        style={{
          objectFit: "cover",
          transform: "scale(1.0)",
          transformOrigin: "top right",
          opacity: 0.7,
        }}
        alt="Beach bonfire"
        priority
      />
      <div className="absolute inset-0 bg-transparent z-10 flex flex-col justify-around items-center text-white text-center px-6 ">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold">
            Welcome to <span className="text-[#FFDBA9]">Sandy Toes,</span>
          </h1>
          <p className="mt-2 text-lg">
            Where Surfing, Travelers and Sunsets Meet
          </p>
        </div>
        {/* TODO: Add a button to book a room */}
        <a
          href="#contact"
          className="bg-[#f6ca83] px-6 py-3 rounded-full text-black hover:bg-accent border border-accent"
        >
          BOOK NOW
        </a>
      </div>
    </section>
  );
}
