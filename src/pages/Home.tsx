import { HeroSection } from "../components/home/HeroSection";
import { FormSection } from "../components/home/FormSection";
import { SelectedWorksSection } from "../components/home/SelectedWorksSection";
import { AboutSection } from "../components/home/AboutSection";
import { VideoSection } from "../components/home/VideoSection";
import { MEDIA_PATHS } from "../constants/assets.constants";


const Home = () => {
  return (
    <div className="w-full">
      <HeroSection />
      {/* <StatsSection /> */}
      <SelectedWorksSection />
      <div className="mx-auto w-full max-w-440">
        <VideoSection
          section="orchestral"
          videoUrl={MEDIA_PATHS.VIDEO_BRATISLAVA}
          posterUrl={MEDIA_PATHS.POSTER_BRATISLAVA}
          workTitle="La culpa fue de la salamandra"
        />
        <AboutSection />
        {/* <MiscellaneousSection /> */}
        <VideoSection
          section="scoring"
          videoUrl={MEDIA_PATHS.VIDEO_LANDING}
          posterUrl={MEDIA_PATHS.POSTER_LANDING}
          workTitle="Trail of light"
        />
        <FormSection />
      </div>
    </div>

  );
};

export default Home;
