import "./globals.css";

export const metadata = {
  title: "Varodom — Developer & Digital Creator",
  description:
    "พอร์ตโฟลิโอของ Varodom นักพัฒนาเว็บไซต์ ตั้งแต่ไอเดียและการออกแบบ ไปจนถึงประสบการณ์ดิจิทัลที่ใช้งานได้จริง",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
