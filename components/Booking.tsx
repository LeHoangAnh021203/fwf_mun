"use client";

import { Calendar, Gift, Phone, Mail } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";

export function Booking() {
  type Branch = {
    id: number;
    name: string;
    lat: number;
    lng: number;
  };

  const branches: Branch[] = useMemo(() => ([
    { id: 1, name: "Vincom Center Bà Triệu", lat: 21.0114912, lng: 105.8499469 },
    { id: 2, name: "Vinhomes Westpoint - W2 01S01", lat: 21.0119945, lng: 105.7857439 },
    { id: 3, name: "Imperia Sky Garden - Toà C, Shophouse C07", lat: 20.9982419, lng: 105.8663047 },
    { id: 4, name: "Đảo Ngọc Ngũ Xã", lat: 21.0452304, lng: 105.8406443 },
    { id: 5, name: "Kosmo Tây Hồ", lat: 21.0679772, lng: 105.8016754 },
    { id: 6, name: "Yên Hoa", lat: 21.0510172, lng: 105.8384213 },
    { id: 7, name: "Vinhomes SkyLake", lat: 21.0200702, lng: 105.7809455 },
    { id: 8, name: "Vincom Phạm Ngọc Thạch", lat: 21.0070567, lng: 105.8326319 },
    { id: 9, name: "Face Wash Fox - Starlake", lat: 21.0523645, lng: 105.7926943 },
    { id: 10, name: "Vinhome Green Bay - Đại Lộ Thăng Long", lat: 21.0013349, lng: 105.784505 },
    { id: 11, name: "Hanoi Tower", lat: 21.0272581, lng: 105.8447507 },
    { id: 48, name: "Times City", lat: 20.9915475, lng: 105.8681091 },
    { id: 12, name: "Parc Mall", lat: 10.7404475, lng: 106.6787347 },
    { id: 13, name: "Vincom Center Landmark 81 - Lầu 3", lat: 10.7948511, lng: 106.7220564 },
    { id: 14, name: "Vincom Mega Mall Thảo Điền - Lầu 3", lat: 10.8023676, lng: 106.7408201 },
    { id: 15, name: "The Sun Avenue - SAV3", lat: 10.784934, lng: 106.7469457 },
    { id: 16, name: "Vincom Plaza - Phan Văn Trị", lat: 10.8271645, lng: 106.6892835 },
    { id: 17, name: "Vincom Plaza - Quang Trung", lat: 10.8295734, lng: 106.672515 },
    { id: 18, name: "Vincom Plaza - Lê Văn Việt", lat: 10.8447924, lng: 106.7786574 },
    { id: 19, name: "Vista Verde", lat: 10.7773998, lng: 106.7569195 },
    { id: 20, name: "Crescent Mall", lat: 10.7290836, lng: 106.7188731 },
    { id: 21, name: "Botanica - Phổ Quang", lat: 10.8084579, lng: 106.6702581 },
    { id: 22, name: "The Everrich Infinity", lat: 10.7608262, lng: 106.6806679 },
    { id: 23, name: "Hoa Lan - Phú Nhuận", lat: 10.7976356, lng: 106.6888018 },
    { id: 24, name: "Võ Thị Sáu", lat: 10.7883849, lng: 106.6922183 },
    { id: 25, name: "MVillage - Trương Định", lat: 10.7766859, lng: 106.6912394 },
    { id: 26, name: "AEON MALL TÂN PHÚ", lat: 10.8016988, lng: 106.6175257 },
    { id: 27, name: "Riviera Point - Quận 7", lat: 10.7321115, lng: 106.7291998 },
    { id: 28, name: "The Symphony - Midtown M6", lat: 10.7235497, lng: 106.7269112 },
    { id: 29, name: "Estella Height - Thủ Đức", lat: 10.7236418, lng: 106.6857114 },
    { id: 30, name: "SC VivoCity", lat: 10.7298577, lng: 106.7032856 },
    { id: 31, name: "AEON MALL Bình Tân", lat: 10.7427958, lng: 106.6119311 },
    { id: 32, name: "NOWZONE Fashion Mall", lat: 10.7627989, lng: 106.6830862 },
    { id: 33, name: "Saigon Centre", lat: 10.7731031, lng: 106.70105 },
    { id: 34, name: "1B Sương Nguyệt Ánh", lat: 10.7728936, lng: 106.6902668 },
    { id: 35, name: "MVillage - Thi Sách", lat: 10.772925, lng: 106.6799671 },
    { id: 36, name: "The Senator Building", lat: 10.803266, lng: 106.73156 },
    { id: 37, name: "MVillage - Nguyễn Du", lat: 10.772451, lng: 106.6929858 },
    { id: 38, name: "Vincom 3/2 - L4-03", lat: 10.7724928, lng: 106.6739314 },
    { id: 39, name: "Face Wash Fox - Marina", lat: 10.7822582, lng: 106.7076248 },
    { id: 40, name: "Lumiere", lat: 10.7901009, lng: 106.7286843 },
    { id: 45, name: "Đảo Kim Cương", lat: 10.789501, lng: 106.7380661 },
    { id: 46, name: "Vincom Saigonres", lat: 10.8057883, lng: 106.7042199 },
    { id: 47, name: "Saigon Pearl", lat: 10.7904901, lng: 106.7192558 },
    { id: 41, name: "177 Trần Phú", lat: 16.066422, lng: 108.2238567 },
    { id: 42, name: "Joi Boutique Bãi Trước", lat: 10.3455038, lng: 107.0769746 },
    { id: 43, name: "Hạ Long - Vũng Tàu", lat: 10.3399596, lng: 107.072538 },
    { id: 44, name: "Gold Coast Nha Trang", lat: 12.2481451, lng: 109.1948614 },
  ]), []);

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string>("");
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [hasAutoRequested, setHasAutoRequested] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
    branch: "",
  });

  const haversineKm = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const sortedBranches = useMemo(() => {
    if (!userLocation) return branches;
    return [...branches]
      .map((b) => ({
        ...b,
        distanceKm: haversineKm(userLocation.lat, userLocation.lng, b.lat, b.lng),
      }))
      .sort((a, b) => (a.distanceKm! - b.distanceKm!));
  }, [userLocation, branches]);

  const formatKm = (km: number) => `${km.toFixed(km < 10 ? 1 : 0)} km`;

  const locateAndSort = useCallback(() => {
    if (isLocating) return;
    setLocationError("");
    setIsLocating(true);
    if (!navigator.geolocation) {
      setLocationError("Thiết bị không hỗ trợ định vị.");
      setIsLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        // Gợi ý chọn chi nhánh gần nhất nếu chưa chọn
        const nearest = [...branches]
          .map((b) => ({ b, d: haversineKm(latitude, longitude, b.lat, b.lng) }))
          .sort((x, y) => x.d - y.d)[0]?.b;
        if (nearest && !formData.branch) {
          setFormData((prev) => ({ ...prev, branch: nearest.name }));
        }
      },
      (err) => {
        setLocationError("Không thể lấy vị trí: " + err.message);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
    // small delay to reset locating flag regardless of callback timing
    setTimeout(() => setIsLocating(false), 1200);
  }, [isLocating, branches, formData.branch]);

  // Auto-request geolocation on first render to maximize chance of user granting permission
  useEffect(() => {
    if (hasAutoRequested) return;
    setHasAutoRequested(true);
    // Try to be polite: if Permissions API exists and already denied, skip auto prompt
    if (typeof navigator !== 'undefined' && (navigator as any).permissions?.query) {
      (navigator as any).permissions
        .query({ name: 'geolocation' as PermissionName })
        .then((status: PermissionStatus) => {
          if (status.state === 'granted' || status.state === 'prompt') {
            // defer slightly to let UI mount
            setTimeout(() => locateAndSort(), 300);
          }
        })
        .catch(() => {
          // If Permissions API not allowed, still attempt once
          setTimeout(() => locateAndSort(), 300);
        });
    } else {
      // No Permissions API: attempt once
      setTimeout(() => locateAndSort(), 300);
    }
  }, [hasAutoRequested, locateAndSort]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          targetTab: "Mụn", // Gửi dữ liệu vào tab "Mụn"
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", phone: "", email: "", notes: "", branch: "" });
      } else {
        setSubmitStatus("error");
        setErrorMessage(result.error || "Có lỗi xảy ra khi gửi thông tin");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage("Có lỗi xảy ra khi gửi thông tin");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section
      id="booking"
      className="pt-0 pb-12 sm:pb-16 lg:py-20 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: "url('/Background1.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Đặt lịch ngay - Nhận ưu đãi đặc biệt
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Đăng ký ngay để nhận tư vấn miễn phí và ưu đãi hấp dẫn
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Booking Form */}
          <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 sm:p-8">
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                Đặt lịch tư vấn miễn phí
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Điền thông tin để nhận tư vấn từ chuyên gia
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 bg-sky-50 text-[black] py-3 border border-sky-300 rounded-lg focus:ring-2 focus:ring-sky-600 focus:border-transparent"
                    placeholder="Nhập họ và tên"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 bg-sky-50 text-[black] py-3 border border-sky-300 rounded-lg focus:ring-2 focus:ring-sky-600 focus:border-transparent"
                    placeholder="Nhập số điện thoại"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 bg-sky-50 text-[black] py-3 border border-sky-300 rounded-lg focus:ring-2 focus:ring-sky-600 focus:border-transparent"
                  placeholder="Nhập email"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Chi nhánh gần nhất
                  </label>
                  <button
                    type="button"
                    onClick={locateAndSort}
                    className="text-sm text-sky-700 hover:text-sky-900 underline"
                  >
                    Dò vị trí để gợi ý
                  </button>
                </div>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleInputChange}
                  className="w-full px-4 bg-sky-50 text-[black] py-3 border border-sky-300 rounded-lg focus:ring-2 focus:ring-sky-600 focus:border-transparent"
                >
                  <option value="">Chọn chi nhánh</option>
                  {sortedBranches.map((b: any) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                      {userLocation && typeof b.distanceKm === "number"
                        ? ` — ${formatKm(b.distanceKm)}`
                        : ""}
                    </option>
                  ))}
                </select>
                {locationError && (
                  <p className="mt-1 text-sm text-red-600">{locationError}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ghi chú
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 bg-sky-50 text-[black] py-3 border border-sky-300 rounded-lg focus:ring-2 focus:ring-sky-600 focus:border-transparent"
                  placeholder="Mô tả tình trạng da hoặc yêu cầu đặc biệt..."
                />
              </div>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-sm sm:text-base">
                  ✅ Thông tin đã được gửi thành công! Chúng tôi sẽ liên hệ lại
                  với bạn sớm nhất.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm sm:text-base">
                  ❌ {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-sky-500 to-cyan-600 text-white py-3 sm:py-4 rounded-lg hover:from-sky-600 hover:to-cyan-700 transition-all font-semibold text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting
                  ? "Đang gửi..."
                  : "Đặt lịch ngay - Miễn phí tư vấn"}
              </button>
            </form>
          </div>

          {/* Gift Section */}
          <div className="space-y-8">
            {/* Gift Image */}
            <div className="relative">
              <div className="relative h-auto w-auto rounded-none sm:rounded-2xl overflow-hidden shadow-2xl bg-sky-300">
                <Image
                  src="/Button.png"
                  alt="Đăng ký nhận quà"
                  width={200}
                  height={100}
                  className="object-containt w-[200px] h-auto animate-pulse hover:animate-none transition-transform duration-1000 hover:scale-105"
                />
              </div>

              {/* Floating gift icon with auto animation */}
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-sky-500 to-cyan-600 rounded-full p-2 shadow-lg animate-bounce">
                <Gift className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Liên hệ trực tiếp
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Hotline</p>
                    <p className="text-gray-600">0889 866 666</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">info@facewashfox.com</p>
                  </div>
                </div>  
              </div>
            </div>

            {/* Special Offer */}
            <div className="bg-gradient-to-r from-sky-500 to-cyan-600 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Gift className="w-8 h-8" />
                <h3 className="text-xl font-bold">Ưu đãi đặc biệt</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  <span>Tư vấn miễn phí 100%</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  <span>Ưu đãi lên đến 35% cho lần đầu trải nghiệm</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  <span>Đăng ký thẻ thành viên Foxie để nhận nhiều quà tặng, ưu đãi hấp dẫn</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
