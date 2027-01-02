import Home from "./Home";
import HomeIntro from "./home-intro/HomeIntro";
import HomePlayGround from "./home-play-ground/HomePlayGround";

const HomeMain = () => {
  return (
    <div className="bg-dark">
      <Home />
      <HomeIntro />
      <HomePlayGround />
    </div>
  );
};

export default HomeMain;
