// Không làm mờ cả trang khi mở: nội dung phải hiện ngay, không chờ JavaScript.
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
