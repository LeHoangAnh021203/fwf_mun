import { Shield, Zap, Heart, Star } from 'lucide-react'
import Image from 'next/image'

const features = [
  {
    icon: Shield,
    title: 'Kỹ thuật',
    description: 'Kỹ thuật nặn mụn chuẩn y khoa, hạn chế để lại thâm mụn, viêm nhiễm.',
  },
  {
    icon: Zap,
    title: 'Sạch sâu',
    description: 'Điều trị mụn kết hợp sạch sâu loại bỏ bã nhờn tích tụ sâu dưới lỗ chân lông.',
  },
  {
    icon: Heart,
    title: 'Ánh sáng sinh học',
    description: 'Chiếu ánh sánh sinh học phục hồi da sau nặn mụn, gom cồi mụn nhanh.',
  },
  {
    icon: Star,
    title: 'Loại bỏ hoàn toàn',
    description: 'Loại bỏ hoàn toàn các tác nhân gây mụn, dưỡng làn da sáng mịn.',
  },
]

export function Technology() {
  return (
    <section id="technology" className="pt-0 pb-12 sm:pb-16 lg:py-20">
      {/* Mobile: Full width image */}
      <div className="block lg:hidden">
        <div className="relative">
          <Image
            src="/Nặn mụn chuẩn y khoa.png"
            alt="Công nghệ Meso không xâm lấn"
            width={500}
            height={500}
            className="object-cover w-full h-auto"
          />
          {/* Floating tech icon */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full p-2 shadow-lg animate-bounce">
            <Zap className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* Desktop: Original layout */}
      <div className="hidden lg:block px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
               Nặn mụn chuẩn y khoa 12 bước
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                TOP 1 CÔNG NGHỆ DƯỠNG VÀ TÁI TẠO LÀN DA
              </p>

              <div className="grid grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-sky-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative group">
              <div className="relative h-auto rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-3xl">
                <Image
                  src="/Nặn mụn chuẩn y khoa.png"
                  alt="Công nghệ Meso không xâm lấn"
                  width={500}
                  height={500}
                  className="object-cover w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Floating tech icon */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full p-2 shadow-lg animate-bounce group-hover:animate-none group-hover:scale-110 transition-all duration-300">
                <Zap className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
