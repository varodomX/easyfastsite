import "./globals.css";

export const metadata = {
  title: "Easyfastsite — รับออกแบบเว็บไซต์ธุรกิจและร้านค้าออนไลน์",
  description:
    "Easyfastsite รับออกแบบและพัฒนาเว็บไซต์ธุรกิจ เว็บไซต์บริษัท ร้านค้าออนไลน์ และ Landing Page พร้อมวางพื้นฐาน SEO และดูแลเว็บไซต์ให้พร้อมต่อยอด",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
