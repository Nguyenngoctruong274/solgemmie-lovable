import banner from "@/assets/collection-banner.jpg";

export function StoryBanner() {
  return (
    <section id="story" className="container-brand py-24 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={banner}
            alt="Solgemmie collection"
            loading="lazy"
            width={1600}
            height={900}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="tracking-brand text-xs text-accent mb-4">OUR STORY</p>
          <h2 className="font-serif text-4xl md:text-5xl italic leading-tight">
            Vẻ đẹp đến từ
            <br /> tâm hồn
          </h2>
          <div className="mt-6 h-px w-12 bg-accent" />
          <p className="mt-8 text-muted-foreground leading-relaxed">
            Solgemmie Jewelry ra đời tại Sài Gòn năm 2018, mang theo niềm tin
            rằng mỗi món trang sức là một câu chuyện riêng. Từng đường nét được
            chế tác thủ công bởi nghệ nhân, tinh tế trong từng chi tiết và bền
            bỉ với thời gian.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Chúng tôi tin vào sự tối giản — nơi vẻ đẹp không cần phô trương,
            chỉ cần đủ tinh tế để chạm đến trái tim người mang.
          </p>
        </div>
      </div>
    </section>
  );
}
