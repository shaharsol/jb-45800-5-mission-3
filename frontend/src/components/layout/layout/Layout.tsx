import Header from "../header/Header";
import Main from "../main/Main";
import Footer from "../footer/Footer";
import './Layout.css'

export default function Layout() {
    return (
        <>
            <Header />
            <main>
                <Main />
            </main>
            <Footer />
        </>
    )
}
