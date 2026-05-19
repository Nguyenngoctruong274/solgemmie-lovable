import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const items = [
  {
    title: "Hướng dẫn đo size",
    body: "Để có size nhẫn chính xác, quý khách vui lòng đo chu vi ngón tay vào buổi tối khi nhiệt độ ổn định. Solgemmie cung cấp bảng quy đổi size chuẩn quốc tế (US / VN / MM) cùng dịch vụ tư vấn đo size tại cửa hàng.",
  },
  {
    title: "Bảo hành & Bảo quản",
    body: "Mỗi sản phẩm được bảo hành trọn đời về chất liệu và đường nét. Vệ sinh và đánh bóng miễn phí 02 lần/năm. Quý khách nên tránh tiếp xúc trực tiếp với nước hoa, hoá chất và cất giữ trong hộp riêng.",
  },
  {
    title: "Giao hàng & Đổi hàng",
    body: "Giao hàng nội thành Hồ Chí Minh trong 24h. Toàn quốc 2–4 ngày làm việc qua đối tác vận chuyển cao cấp. Đổi mẫu trong vòng 7 ngày với sản phẩm còn nguyên trạng và hộp đựng.",
  },
  {
    title: "Hình thức Thanh toán",
    body: "Thanh toán linh hoạt qua chuyển khoản ngân hàng, ví điện tử (Momo / ZaloPay), thẻ Visa / Master và tiền mặt khi nhận hàng (COD) áp dụng cho đơn dưới 5.000.000₫.",
  },
  {
    title: "Điều kiện VIP",
    body: "Khách hàng tích luỹ từ 30.000.000₫ trở thành thành viên VIP, hưởng ưu đãi 10% trọn đời, ưu tiên đặt riêng các thiết kế giới hạn và lời mời sự kiện riêng tư của Solgemmie.",
  },
];

export function PolicySection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="policy" className="py-24 md:py-32 bg-secondary">
      <div className="container-brand max-w-3xl">
        <div className="text-center mb-14">
          <p className="tracking-brand text-xs text-accent mb-4">POLICY</p>
          <h2 className="font-serif text-4xl md:text-5xl italic">
            Thông tin chính sách
          </h2>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.title}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-6 text-left group"
                >
                  <span className="font-serif text-xl md:text-2xl text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                  </span>
                  <span className="text-accent shrink-0">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div
                  className="grid transition-all duration-500 ease-in-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 text-muted-foreground leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
