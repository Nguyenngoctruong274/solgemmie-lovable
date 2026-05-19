import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { jadeProducts } from "@/data/jadeProducts";

const PRODUCTS_PER_PAGE = 12;
const INSTAGRAM_URL = "https://www.instagram.com/iambngoc._/";

export function FeaturedCollection() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(jadeProducts.length / PRODUCTS_PER_PAGE);
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  const products = jadeProducts.slice(start, start + PRODUCTS_PER_PAGE);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    window.requestAnimationFrame(() => {
      document.getElementById("collection")?.scrollIntoView({ block: "start" });
    });
  };

  const PaginationControls = ({ label }: { label: string }) => (
    <div className="flex items-center gap-2" aria-label={label}>
      <button
        type="button"
        onClick={() => goToPage(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Trang trước"
        className="inline-flex h-9 w-9 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35"
      >
        <ChevronLeft size={17} />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          onClick={() => goToPage(pageNumber)}
          aria-label={`Trang ${pageNumber}`}
          aria-current={pageNumber === page ? "page" : undefined}
          className={`h-9 min-w-9 border px-3 text-xs tracking-brand transition-colors ${
            pageNumber === page
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-foreground hover:border-accent hover:text-accent"
          }`}
        >
          {pageNumber}
        </button>
      ))}
      <button
        type="button"
        onClick={() => goToPage(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Trang sau"
        className="inline-flex h-9 w-9 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35"
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );

  return (
    <section id="collection" className="scroll-mt-40 py-24 md:py-32 container-brand">
      <div className="text-center mb-16">
        <p className="tracking-brand text-xs text-accent mb-4">JADE EDIT</p>
        <h2 className="font-serif text-4xl md:text-5xl italic">
          Bộ sưu tập
        </h2>
        <div className="mt-6 mx-auto h-px w-12 bg-accent" />
      </div>

      <div className="mb-8 flex flex-col items-center justify-between gap-4 border-y border-border py-4 text-sm text-muted-foreground md:flex-row">
        <span>
          Đang xem {start + 1}-{Math.min(start + PRODUCTS_PER_PAGE, jadeProducts.length)} / {jadeProducts.length} mẫu
        </span>
        <PaginationControls label="Phân trang đầu bộ sưu tập Jade" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10" aria-live="polite">
        {products.map((p) => (
          <article key={p.name} className="group hover-lift">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} trên Instagram`}
              className="block"
            >
            <div className="relative overflow-hidden bg-muted aspect-[3/4]">
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                width={1080}
                height={1080}
                className="absolute inset-0 w-full h-full object-cover img-zoom"
              />
            </div>
            <div className="pt-5 text-center">
              <h3 className="font-serif text-lg md:text-xl text-foreground">
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground tracking-wide">
                {p.price}
              </p>
            </div>
            </a>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <PaginationControls label="Phân trang cuối bộ sưu tập Jade" />
      </div>
    </section>
  );
}
