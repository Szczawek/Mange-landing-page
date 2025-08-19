import "./navigation.css";

export default function NavBar() {
    return <header className="navigation-header">
            <a className="logo-link" href="#" target="blank"><img className="logo" alt="logo" src="/images/logo.svg" /></a>
            <nav className="navigation">
                        <button className="menu-btn h-desktop"><img alt="menu button" src="/images/icon-hamburger.svg"/></button>    
            <ul className="navigation-list">
                    <li className="page-link"><a href="#pircing" target="blank">Pricing</a></li>
                    <li className="page-link"><a href="#product" target="blank">Product</a></li>
                    <li className="page-link"><a href="#about-us" target="blank">About Us</a></li>
                    <li className="page-link"><a href="#careers" target="blank">Careers</a></li>
                    <li className="page-link"><a href="#community" target="blank">Community</a></li>  
                </ul>
            </nav>
            <button className="form-btn h-mobile">Get Started</button>        </header>
}
