export function Hero() {
  return (
    <section className="relative w-full h-[88vh] min-h-[600px] overflow-hidden">
      <img
        src="/jade/solgemmie_027_654812286_18109072927701359_537921990990728182_n.jpg"
        alt="Solgemmie Jewelry heart pendant in a gold frame"
        width={1440}
        height={1440}
        className="absolute inset-0 w-full h-full object-cover object-[62%_46%]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(42, 24, 16, 0.82) 0%, rgba(59, 34, 23, 0.56) 36%, rgba(59, 34, 23, 0.12) 70%, transparent 100%)",
        }}
      />

      <div className="relative h-full container-brand flex items-center">
        <div className="max-w-xl text-[oklch(0.97_0.01_75)] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
          <p className="tracking-brand text-xs mb-6 text-[oklch(0.85_0.05_75)]">
            SAIGON · SINCE 2018
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] italic">
            Beauty
            <br />
            of the soul
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/85 font-serif italic max-w-md">
            Accessories &amp; Jewelry — thiết kế thủ công, dành riêng cho người
            trân trọng vẻ đẹp tinh tế.
          </p>
          <a
            href="#collection"
            className="inline-block mt-10 px-8 py-4 bg-[oklch(0.74_0.07_75)] text-[oklch(0.245_0.035_40)] tracking-brand text-xs uppercase hover:bg-[oklch(0.97_0.01_75)] transition-colors duration-500"
          >
            Khám phá bộ sưu tập
          </a>
        </div>
      </div>
    </section>
  );
}
