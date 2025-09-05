import './globals.css'

export const metadata = {
  title: 'Ads ETL Dashboard - Tất cả dữ liệu quảng cáo trong 1 dashboard',
  description: 'Dịch vụ ETL tự động cho Facebook Ads & TikTok Ads. Không cần copy-paste Excel, có báo cáo tự động hằng ngày.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}