import "./comments.css";

export default function Comments() {
    return <div id="about-us" className="opinions"> 
        <h2 className="title"></h2>
        <div className="comments">
            <div className="post-container">
                <header className="top-box">
                    <div className="profile-pic">
                        <img src="/images/avatar-anisha.png" alt="profile picutre" />
                    </div>
                    <h2 className="nick">Anisha Li</h2>
                </header>
                <p className="post-content">"Manage has supercharged our team's workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated."</p>
            </div>
            <div className="post-container">
                <header className="top-box">
                    <div className="profile-pic">
                        <img src="/images/avatar-ali.png" alt="profile picutre" />
                    </div>
                    <h2 className="nick">Ali Bravo</h2>
                </header>
            <p className="post-content">"We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused."</p>
            </div>
            <div className="post-container">
                <header className="top-box">
                    <div className="profile-pic">
                        <img src="/images/avatar-richard.png" alt="profile picutre" />
                    </div>
                    <h2 className="nick">Richard Watts</h2>
                </header>
                <p className="post-content">"Manage allows us to provide structure and process. It keeps us organized and focused. I can't stop recommending them to everyone I talk to!"</p>
            </div>
             <div className="post-container">
                <header className="top-box">
                    <div className="profile-pic">
                        <img src="/images/avatar-shanai.png" alt="profile picutre" />
                    </div>
                    <h2 className="nick">Shanai Gough</h2>
                </header>
                <p className="post-content">"Their software allows us to track, manage and collaborate on or projects from anywhere. It keeps the whole team in-sync without being intrusive."</p>
            </div>
        </div>
    </div>
}
