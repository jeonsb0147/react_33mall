import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">
      <div className="f-wrap">
        <div className="f-top">
          <Link
            to="/"
            onClick={() => {
              window.scrollTo(0, 0);
            }}
          >
            <div className="left">
              <img src="/img/f-logo.png" alt="" />
            </div>
          </Link>
          <ul className="right">
            <li>회사소개</li>
            <li>이용약관</li>
            <li>개인정보처리방침</li>
          </ul>
        </div>
        <div className="line"></div>
        <div className="copyright">
          <p>Copyright © 2026 NEXT BASE. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
