import Image from 'next/image';

const benefits = [
  {
    icon: '🧼',
    title: 'Làm sạch sâu',
    description: 'Loại bỏ bã nhờn, cặn trang điểm và tế bào chết',
  },
  {
    icon: '🛡️',
    title: 'Giảm viêm mụn',
    description: 'Hỗ trợ giảm sưng đỏ, hạn chế lây lan mụn',
  },
  {
    icon: '✨',
    title: 'Hạn chế thâm sẹo',
    description: 'Quy trình chuẩn y khoa giúp giảm nguy cơ thâm, sẹo',
  },
  {
    icon: '⚡',
    title: 'Phục hồi nhanh',
    description: 'Hướng dẫn chăm sóc giúp da phục hồi nhanh hơn',
  },
];

const process = [
  {
    step: '01',
    title: 'Đánh giá & tư vấn',
    description: 'Phân tích tình trạng da bằng máy soi da AI',
  },
  {
    step: '02',
    title: 'Làm sạch chuyên sâu',
    description: 'Tẩy trang, tẩy tế bào chết và hút mụn',
  },
  {
    step: '03',
    title: 'Nặn mụn chuẩn y khoa',
    description: 'Kỹ thuật tối ưu để hạn chế tổn thương da',
  },
  {
    step: '04',
    title: 'Chăm sóc sau điều trị',
    description: 'Đắp mặt nạ, Điện di lạnh và bôi kem phục hồi',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="pt-0 pb-12 sm:pb-16 lg:py-20">
      {/* Mobile: Full width image */}
      <div className="block lg:hidden">
        <div className="relative">
          <Image
            src="/Đặt lịch trải nghiệm.png"
            alt="Quy trình nặn mụn"
            width={700}
            height={500}
            className="object-cover w-full h-auto"
          />
          {/* Floating benefits icon */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full px-2 py-1 shadow-lg animate-bounce text-white text-xs font-bold">
            ❤
          </div>
        </div>

        <div className="flex flex-col items-center justify-center pt-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Tác nhân gây mụn</h2>
          <Image
            src="/Làm sạch da.png"
            alt="Quy trình nặn mụn"
            width={700}
            height={500}
            className="object-cover w-full h-auto"
          />
        </div>

        {/* Mobile content below image */}
        <div className="px-4 py-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Quy  trình nặn mụn chuẩn y khoa 12 bước
            </h2>
            <p className="text-lg text-gray-600 mb-6">
            Quy  trình nặn mụn chuẩn y khoa 12 bước mang lại nhiều lợi ích tuyệt vời cho làn da của bạn
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-3 text-xl">
                    <span>{benefit.icon}</span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quy trình điều trị</h3>
              <div className="space-y-4">
                {process.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: Original layout */}
      <div className="hidden lg:block px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Benefits */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Quy trình nặn mụn chuẩn y khoa 12 bước</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Công nghệ Meso mang lại nhiều lợi ích tuyệt vời cho làn da của bạn
            </p>
          </div>

          <div className="grid grid-cols-4 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                  <span>{benefit.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Process */}
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Quy trình điều trị</h3>
              <div className="space-y-6">
                {process.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative group">
              <div className="relative h-auto rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-3xl">
                <Image
                  src="/Đặt lịch trải nghiệm.png"
                  alt="Nặn mụn chuẩn y khoa"
                  width={700}
                  height={500}
                  className="object-cover w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Floating benefits icon */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full px-2 py-1 shadow-lg animate-bounce group-hover:animate-none group-hover:scale-110 transition-all duration-300 text-white text-sm font-bold">
                ❤
              </div>
            </div>

            <div className="flex justify-center items-centerrelative h-auto rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-3xl w-full">
              <Image
                src="/Làm sạch da.png"
                alt="Nặn mụn chuẩn y khoa"
                width={700}
                height={500}
                className="object-cover w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className='bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full px-2 py-1 shadow-lg animate-bounce text-white text-xs font-bold'>
              <h2 className="text-center text-2xl sm:text-3xl font-bold text-white-900 mb-4 mt-4 ">
               Tác nhân gây mụn
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
