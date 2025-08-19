import "./endinfo.css";

export default function EndInfo() {
    return <footer id="pircing" className="end-info">
            <div className="search-box">
                <label htmlFor="search-inp">
                    <input placeholder="Updates in your inbox..."  className="search" type="search" id="search-inp"/> 
                </label>
                <button className="submit-form">GO</button>
            </div>
            <div className="links">
                <ul className="sub-links">
                    <li className="sub-link"><a href="#"target="blank">Home</a></li>
                    <li className="sub-link"><a href="#"target="blank">Careers</a></li>
                    <li className="sub-link"><a href="#"target="blank">Pricing</a></li>
                    <li className="sub-link"><a href="#"target="blank">Community</a></li>
                    <li className="sub-link"><a href="#"target="blank">Products</a></li>
                    <li className="sub-link"><a href="#"target="blank">Privacy Policy</a></li>
                    <li className="sub-link"><a href="#"target="blank">About Us</a></li>                    
                </ul>
            </div>
            <div className="seg-two"> 
                <ul className="media-links-container">
                    <li className="media-link"><a href="#" target="blank"><img src="/images/icon-facebook.svg"  alt="media profile"/></a></li>
                    <li className="media-link"><a href="#" target="blank"><img src="/images/icon-youtube.svg"  alt="media profile"/></a></li>
                    <li className="media-link"><a href="#" target="blank"><img src="/images/icon-twitter.svg" alt="media profile"/></a></li>                    
                    <li className="media-link"><a href="#" target="blank"><img src="/images/icon-pinterest.svg" alt="media profile"/></a></li>
                    <li className="media-link"><a href="#" target="blank"><img src="/images/icon-instagram.svg" alt="media profile"/></a></li>
                </ul>
                <img className="footer-logo" src="/images/logo-two.svg" alt="logo"/>
            </div>
            <p className="desc">Copyright 2020. All rights Reserved</p>
        </footer>
}
