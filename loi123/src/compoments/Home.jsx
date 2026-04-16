import { useState } from "react";
import logo from "../assets/logo.png";
import banner from "../assets/banner.png";
import anh1 from "../assets/anh1.png";
import anh2 from "../assets/anh2.png";
import anh3 from "../assets/anh3.png";
import anh6 from "../assets/anh6.png";
import anh4 from "../assets/anh4.jpg";
import anh5 from "../assets/anh5.jpg";

function Home() {
  const [tab, setTab] = useState("home");

  return (
    <div className="container">
      <img src={banner} className="banner" />

      <div className="overlay">
        {/* HEADER */}
        <div className="header">
          <img src={logo} className="logo" />

          <nav>
            <button onClick={() => setTab("home")}>Trang chủ</button>
            <button onClick={() => setTab("about")}>Giới thiệu</button>
            <button onClick={() => setTab("news")}>Tin tức</button>
            <button onClick={() => setTab("contact")}>Liên hệ</button>
            <button onClick={() => setTab("order")}>Đặt hàng</button>
          </nav>
        </div>
      </div>
      <div className="gallery">
  <div className="left">
    <img src={anh1} alt="coffee main" />
  </div>

  <div className="right">
    <img src={anh2} alt="coffee 1" />
    <img src={anh3} alt="coffee 2" />
  </div>
  
</div>
<div 
  className="menu-section"
  style={{ backgroundImage: `url(${anh6})` }}
>
  <div className="menu-overlay">
    <h2 className="menu-title">Menu</h2>

    <div className="menu-container">

      {/* CỘT TRÁI */}
      <div className="menu-column">
        <div className="menu-row"><span>Cà phê sữa</span><span>25k</span></div>
        <div className="menu-row"><span>Cà phê muối</span><span>25k</span></div>
        <div className="menu-row"><span>Cà phê sữa dừa</span><span>25k</span></div>
        <div className="menu-row"><span>Cà phê sữa Sài Gòn</span><span>25k</span></div>
        <div className="menu-row"><span>Cà phê đen</span><span>20k</span></div>
      </div>

      {/* CỘT PHẢI */}
      <div className="menu-column">
        <div className="menu-row"><span>Cà phê Espresso</span><span>35k</span></div>
        <div className="menu-row"><span>Cà phê Mocha</span><span>35k</span></div>
        <div className="menu-row"><span>Cà phê Capuchino</span><span>35k</span></div>
        <div className="menu-row"><span>Cà phê Latte</span><span>35k</span></div>
        <div className="menu-row"><span>Cà phê IceCream Latte</span><span>40k</span></div>
      </div>

    </div>

    <button className="menu-button">Xem thêm Menu</button>
  </div>
</div>
{/* NEWS */}
<section className="cf-news">
  <div className="cf-news-wrap">
    <div className="cf-card">
      <img src={anh4} alt="anh4" />
      <h3>Chế biến cà phê</h3>
      <p>
        Cà phê sạch là cà phê nguyên chất không pha trộn thêm bất kỳ loại bột hay phụ gia nào.
      </p>
    </div>

    <div className="cf-card">
      <img src={anh5} alt="anh5" />
      <h3>Các loại cà phê phổ biến tại Việt Nam</h3>
      <p>
        Tổng hợp những loại cà phê được ưa chuộng nhất hiện nay.
      </p>
    </div>
  </div>
</section>

{/* FOOTER */}
<footer className="cf-footer">
  <div className="cf-footer-box">

    {/* LOGO */}
    <div className="cf-brand">
      <img src={logo} className="cf-logo" />
      <h2>Messi</h2>
    </div>

    {/* CONTENT */}
    <div className="cf-grid">

      <div className="cf-col">
        <h4>KẾT NỐI</h4>
        <p>
          Chúng tôi không chỉ phục vụ cà phê, mà còn mang đến trải nghiệm tinh tế – nơi hương vị đậm đà và không gian đẳng cấp cùng nhau thăng hoa.
        </p>
      </div>

      <div className="cf-col">
        <h4>LIÊN HỆ</h4>
        <ul>
          <li>📍 Kon Tum </li>
          <li>📞 0913533457</li>
          <li>✉️ coffee@gmail.com</li>
          <li>🌐 Phan Đình Phùng </li>

        </ul>
      </div>

      <div className="cf-col">
        <h4>MENU</h4>
        <ul>
          <li>Trang chủ</li>
          <li>Giới thiệu</li>
          <li>Thực đơn</li>
          <li>Liên hệ</li>
          <li>Đặt hàng</li>
        </ul>
      </div>

      <div className="cf-col">
        <h4>THEO DÕI</h4>
        <button className="cf-btn">ĐẶT BÀN</button>
      </div>

    </div>
  </div>
</footer>
    </div>
    
  );
}

export default Home;