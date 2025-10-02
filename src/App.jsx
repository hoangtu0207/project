import Footer from "./component/TrangChu/Footer";
import Header from "./component/TrangChu/Header";
import Main from "./component/TrangChu/Main";
import Section from "./component/TrangChu/Section";

export default function App() {
    return (
        <div class="flex flex-col min-h-screen">
            <Header />
            <Section />
            <Main />
            <Footer />
        </div>
    );
}
