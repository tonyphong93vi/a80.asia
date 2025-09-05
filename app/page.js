export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Tất cả dữ liệu quảng cáo Facebook & TikTok của bạn,<br />
            <span className="text-primary">gói gọn trong 1 dashboard</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Không cần copy-paste Excel, không cần login nhiều nơi. Có báo cáo tự động hằng ngày.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="btn-primary text-lg">Xem demo ngay</button>
            <button className="btn-secondary text-lg">Trải nghiệm 7 ngày miễn phí</button>
          </div>
        </div>
      </section>

      {/* Pain → Solution */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Vấn đề bạn đang gặp phải</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  Mất hàng giờ mỗi ngày để kéo số liệu từ nhiều platform
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  Dữ liệu rời rạc, khó so sánh hiệu quả giữa các kênh
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  Báo cáo thủ công dễ sai sót, không real-time
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Giải pháp của chúng tôi</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  ETL tự động kết nối tất cả nguồn dữ liệu
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  Dashboard BI hợp nhất, update real-time
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  Báo cáo tự động PDF/Excel hàng tuần
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Dashboard */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Dashboard thực tế</h2>
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-gray-600">Biểu đồ chi tiêu, CPC, CPM, ROAS từ nhiều kênh → 1 nơi</p>
              </div>
            </div>
          </div>
          <button className="btn-primary">Xem Live Demo</button>
        </div>
      </section>

      {/* Tính năng chính */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Tính năng chính</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔗</span>
              </div>
              <h3 className="font-semibold mb-2">Kết nối nhanh</h3>
              <p className="text-gray-600">Facebook Ads, TikTok Ads trong vài phút</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="font-semibold mb-2">Dashboard hợp nhất</h3>
              <p className="text-gray-600">Update real-time, tất cả trong 1 nơi</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="font-semibold mb-2">Báo cáo tự động</h3>
              <p className="text-gray-600">Xuất PDF/Excel hàng tuần</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold mb-2">Dễ scale</h3>
              <p className="text-gray-600">Thêm Google Ads, Shopee Ads...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Gói dịch vụ</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold mb-4">Starter</h3>
              <div className="text-3xl font-bold text-primary mb-4">$199<span className="text-lg text-gray-600">/tháng</span></div>
              <ul className="space-y-3 mb-8">
                <li>✓ 2 nguồn dữ liệu</li>
                <li>✓ 1 dashboard</li>
                <li>✓ Báo cáo hàng tuần</li>
                <li>✓ Support email</li>
              </ul>
              <button className="btn-secondary w-full">Chọn gói này</button>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm">
                Phổ biến
              </div>
              <h3 className="text-xl font-bold mb-4">Pro</h3>
              <div className="text-3xl font-bold text-primary mb-4">$499<span className="text-lg text-gray-600">/tháng</span></div>
              <ul className="space-y-3 mb-8">
                <li>✓ Đa nguồn dữ liệu</li>
                <li>✓ Custom KPI</li>
                <li>✓ Báo cáo real-time</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="btn-primary w-full">Chọn gói này</button>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold mb-4">Enterprise</h3>
              <div className="text-3xl font-bold text-primary mb-4">Liên hệ</div>
              <ul className="space-y-3 mb-8">
                <li>✓ Unlimited nguồn</li>
                <li>✓ Custom dashboard</li>
                <li>✓ API access</li>
                <li>✓ Dedicated support</li>
              </ul>
              <button className="btn-secondary w-full">Liên hệ</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Khách hàng nói gì</h2>
          <div className="bg-blue-50 rounded-lg p-8 max-w-3xl mx-auto">
            <p className="text-xl text-gray-700 mb-6 italic">
              "Chúng tôi tiết kiệm 20 giờ mỗi tháng khi dùng dịch vụ này. Dashboard rất trực quan và dữ liệu luôn chính xác."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-semibold">Marketing Agency A</p>
                <p className="text-gray-600">Digital Marketing Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Dừng copy-paste Excel.<br />
            Nhận dashboard của bạn trong 7 ngày.
          </h2>
          <div className="flex gap-4 justify-center">
            <button className="bg-white text-primary hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Book Demo
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Liên hệ ngay
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2024 Ads ETL Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}