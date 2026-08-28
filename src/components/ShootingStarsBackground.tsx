import { ShootingStars } from "./ui/shooting-stars";
import { StarsBackground } from "./ui/stars-background";

const ShootingStarsBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <StarsBackground />
      <ShootingStars />
    </div>
  );
};

export default ShootingStarsBackground;
