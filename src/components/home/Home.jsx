import "./home.css";

export default function News() {
    return <div id="product" className="news">
            <header>
                <h2 className="news-title">Bring everyone together to build better products.</h2>
                <p className="news-sub-title">Manage makes it simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.</p>
                <button className="form-btn">Get Started</button>
            </header>
            <div className="graph">
                <div className="box">
                    <img className="graph-img" src="/images/illustration-intro.svg" alt="decoration graph" />
                </div>
            </div>
        </div>
}
