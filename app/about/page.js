export const metadata = { title: '当院について | さくらメディカルクリニック' };

export default function About() {
  return (
    <section className="section">
      <div className="container narrow">
        <h1 className="page-title">当院について</h1>

        <div className="about-block">
          <h2>院長挨拶</h2>
          <p>
            はじめまして、院長の山田太郎です。地域の皆さまが安心して健康について相談できる場所でありたいという想いから、
            このクリニックを開院しました。小さなお子様からご年配の方まで、丁寧な診療を心がけています。
          </p>
        </div>

        <div className="about-block">
          <h2>医院概要</h2>
          <table className="info-table">
            <tbody>
              <tr><th>医院名</th><td>さくらメディカルクリニック</td></tr>
              <tr><th>院長</th><td>山田 太郎</td></tr>
              <tr><th>診療科目</th><td>内科・皮膚科・予防接種</td></tr>
              <tr><th>住所</th><td>〒000-0000 東京都渋谷区サンプル1-2-3</td></tr>
              <tr><th>電話番号</th><td>00-0000-0000</td></tr>
              <tr><th>診療時間</th><td>9:00〜18:00</td></tr>
              <tr><th>休診日</th><td>水曜日・日曜日・祝日</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}