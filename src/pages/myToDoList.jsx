import Navbar from "../components/navbar";
import Header from "../components/header";
import MainSection from "../components/mainSection";
import Footer from "../components/footer";
import { ProvideData } from "../dataProviderContext";

export default function MyTodoList() {
    return (
        <>
            <ProvideData>
                <Navbar />
                <main className={`flex w-full min-h-svh justify-center`}>
                    <div className={`flex flex-col gap-5 min-w-60 p-6  mt-24`}>
                        <Header />
                        <MainSection />
                    </div>
                </main>
                <Footer />
            </ProvideData>
        </>

    )
}