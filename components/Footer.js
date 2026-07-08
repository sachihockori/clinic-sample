export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-name">さくらメディカルクリニック</p>
        <p>〒000-0000 東京都渋谷区サンプル1-2-3</p>
        <p>TEL: 00-0000-0000 ／ 診療時間: 9:00〜18:00(水・日休診)</p>
        <p className="copyright">© {new Date().getFullYear()} Sakura Medical Clinic</p>
      </div>
    </footer>
  );
}