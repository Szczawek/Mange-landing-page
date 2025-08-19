import "./info.css";

export default function Info() {
    return <div id="community" className="info">
                <header className="title-bar">
                    <h2 className="title">What's different about Manage?</h2>
                    <p className="sub-title">Manage provides all the functionality your team needs, without the complexity. Our software is tailor-made for modern digital product teams.</p>
                </header>
                <div className="container-post">
                    <div className="post-no">
                        <div className="title-box">
                            <p className="tag-post">01</p>
                            <h3 className="post-title">Track company-wide progress</h3>
                        </div>
                        <p className="content">See how your day-to-day tasks fit into the winder vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.</p>
                    </div>
                    <div className="post-no">
                        <div className="title-box">
                            <p className="tag-post">02</p>
                            <h3 className="post-title">Advanced built-in reports</h3>
                        </div>
                        <p className="content">Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out reports you need to keep key stakeholders informed.</p>
                    </div>
                    <div className="post-no">
                        <div className="title-box">
                            <p className="tag-post">03</p>
                            <h3 className="post-title">Everything you need in one place</h3>
                        </div>
                        <p className="content">Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.</p>
                    </div>
                </div>
            </div>
}
