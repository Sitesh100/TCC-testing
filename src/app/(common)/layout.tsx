import Footer from "@/components/shareds/Footer/Footer";
import NavBar from "@/components/shareds/NavBar/NavBar";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {

    return (
        < >
            <NavBar />

            <main >
                {children}
            </main>
            <Footer />

        </>
    );
};

export default CommonLayout;