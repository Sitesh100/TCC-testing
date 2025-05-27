import Approach from "@/components/modules/Home/Approach";
import Banner from "@/components/modules/Home/Banner/Banner";

// import NavBar from "@/components/shareds/NavBar/NavBar";

import Compassion from "@/components/modules/Home/Banner/Compassion/Compassion";
import MobileBanner from "@/components/modules/Home/Banner/MobileBanner";
import BookASection from "@/components/modules/Home/BookASection";
import CoreValue from "@/components/modules/Home/CoreValue";
import Founder from "@/components/modules/Home/Founders";
import OrganizationalServices from "@/components/modules/Home/OrganizationalServices";
import OurService from "@/components/modules/Home/OurService";


const HomePage = () => {
    return (
        <div className="">
            {/* 
<!--             <NavBar /> -->
<!--             <Banner /> --> */}

            <div className="hidden md:block">
                <Banner />
            </div>
            <div className="md:hidden">
                <MobileBanner />
            </div>
            <Compassion />
            <Approach />
            <CoreValue />
            <OurService />
            <OrganizationalServices />
            <Founder />
            <BookASection />


        </div>
    );
};

export default HomePage;