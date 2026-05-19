const lookbook = [
  {
    src: "/jade/solgemmie_007_624995148_18092993833800913_4523829168049185248_n.jpg",
    alt: "Jade jewelry styled on warm fabric",
    className: "md:col-span-5 md:row-span-2 aspect-[4/5]",
  },
  {
    src: "/jade/solgemmie_012_624446890_18093597716498714_6400892504735083070_n.jpg",
    alt: "Close view of a jade accessory",
    className: "md:col-span-3 aspect-square",
  },
  {
    src: "/jade/solgemmie_016_625336098_18062946980309720_5078105959535591541_n.jpg",
    alt: "Jade piece with gold detail",
    className: "md:col-span-4 aspect-[5/4]",
  },
  {
    src: "/jade/solgemmie_029_651497695_18009794654691669_926439314707635445_n.jpg",
    alt: "Vertical jade product portrait",
    className: "md:col-span-4 md:row-span-2 aspect-[3/4]",
  },
  {
    src: "/jade/solgemmie_031_653897258_18060585596391798_5373315431631271050_n.jpg",
    alt: "Jade collection arrangement",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    src: "/jade/solgemmie_038_622793209_17971339394844330_3473340300765124562_n.jpg",
    alt: "Minimal jade jewelry detail",
    className: "md:col-span-4 aspect-square",
  },
  {
    src: "/jade/solgemmie_044_626538229_18070376381532239_6453013077467305523_n.jpg",
    alt: "Jade accessory product image",
    className: "md:col-span-3 aspect-square",
  },
  {
    src: "/jade/solgemmie_050_631888245_18423981292141738_3263364750809116749_n.jpg",
    alt: "Solgemmie jade product still life",
    className: "md:col-span-5 aspect-[5/4]",
  },
];

export function JadeLookbook() {
  return (
    <section id="jade" className="bg-[oklch(0.245_0.035_40)] py-24 md:py-32 text-[oklch(0.975_0.008_75)]">
      <div className="container-brand">
        <div className="mb-14 grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="tracking-brand text-xs text-[oklch(0.74_0.07_75)] mb-4">
              JADE LOOKBOOK
            </p>
            <h2 className="font-serif text-4xl md:text-6xl italic leading-tight">
              Những sắc ngọc dành cho ngày chậm lại
            </h2>
          </div>
          <p className="max-w-xl text-sm md:text-base leading-8 text-white/70">
            Chọn lọc từ album Solgemmie Jade: sắc xanh dịu, bề mặt trong, phom nhỏ vừa đủ để đeo hằng ngày nhưng vẫn giữ cảm giác riêng tư của một món trang sức đặt làm.
          </p>
        </div>

        <div className="grid auto-rows-[minmax(160px,auto)] grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          {lookbook.map((item) => (
            <figure
              key={item.src}
              className={`group relative overflow-hidden bg-white/5 ${item.className}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={1080}
                height={1080}
                className="h-full w-full object-cover img-zoom"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
