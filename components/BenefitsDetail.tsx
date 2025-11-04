import Image from 'next/image'

const benefits = [
  {
    title: 'GIẢM VIÊM MỤN',
    subtitle: 'HẠN CHẾ SƯNG ĐỎ',
    description: 'Làm dịu vùng mụn viêm, hỗ trợ giảm sưng và hạn chế lây lan.',
  },
  {
    title: 'LÀM SẠCH LỖ CHÂN LÔNG',
    subtitle: 'DA THOÁNG & ÍT BÍ TẮC',
    description: 'Làm sạch sâu và mở nang lông nhẹ nhàng để hạn chế nhân mụn mới.',
  },
  {
    title: 'HẠN CHẾ THÂM SẸO',
    subtitle: 'BẢO TỒN BỀ MẶT DA',
    description: 'Quy trình chuẩn y khoa giúp tối ưu khả năng lành thương và giảm thâm.',
  },
  {
    title: 'HỖ TRỢ PHỤC HỒI',
    subtitle: 'HƯỚNG DẪN SAU ĐIỀU TRỊ',
    description: 'Cá nhân hoá chăm sóc sau nặn mụn để phục hồi nhanh và bền vững.',
  },
]

export function BenefitsDetail() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lợi ích nổi bật của quy trình chăm sóc da mụn
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tập trung giảm viêm, làm sạch an toàn và hạn chế thâm sẹo cho làn da khoẻ hơn
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="relative h-auto rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-3xl">
              <Image
                src="/Nặn mụn chuẩy y khoa.png"
                alt="Quy trình chăm sóc da mụn"
                width={650}
                height={500}
                className="object-contain transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-sky-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Floating detail icon */}
            <div className="absolute -top-3 -right-3 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full px-2 py-1 shadow-lg animate-bounce group-hover:animate-none group-hover:scale-110 transition-all duration-300 text-white text-sm font-bold">
              ★
            </div>
          </div>

          {/* Benefits List */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-sky-600 font-semibold mb-2">
                    {benefit.subtitle}
                  </p>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA */}
            <div className="mt-8 p-6 rounded-xl shadow-lg bg-white/80">
              <h4 className="text-lg font-bold text-gray-900 mb-2">
                Bạn muốn trải nghiệm tất cả lợi ích này?
              </h4>
              <p className="text-gray-600 mb-4">
                Đặt lịch tư vấn miễn phí ngay hôm nay để được đội ngũ nhà Cáo đánh giá 
                và tư vấn phương pháp điều trị phù hợp nhất.
              </p>
              <a href="#booking" className="w-full bg-gradient-to-r from-cyan-500 to-sky-600 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-sky-700 transition-all font-semibold text-center block">
                Đặt lịch tư vấn miễn phí
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
