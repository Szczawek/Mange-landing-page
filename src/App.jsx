import "./styles.css";
import {lazy, Suspense} from "react";
import LoadingPage from "./components/waiting-screen/LoadingPage.jsx";
const Home = lazy(()=>import("./components/home/Home.jsx"));
const NavBar = lazy(()=>import("./components/navigation/NavBar.jsx"));
const EndInfo = lazy(()=>import("./components/footer/EndInfo.jsx"));
const Info = lazy(()=>import("./components/info/Info.jsx"));
const Comments = lazy(()=>import("./components/comment-section/Comments.jsx"));
const AppForm = lazy(()=>import("./components/form-application/AppForm.jsx"));

export default function App() {
    return <Suspense fallback={<LoadingPage/>}>
            <div className="app">
                <NavBar/>
                <Home/>
                <Info/>
                <Comments/>
                <AppForm/>
                <EndInfo/>
            </div>
        </Suspense>
}
