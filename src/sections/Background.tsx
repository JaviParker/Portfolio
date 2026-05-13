import Particles from "../Backgrounds/Particles/Particles";

const Background: React.FC = ({}) => {
  return (
    <>
      {/* Fixed background image */}
      <div className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none">
        <img
          src="/assets/background.png"
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      {/* Particles overlay */}
      <div className="fixed top-0 left-0 w-full h-screen z-[1] pointer-events-none">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={180}
          particleSpread={10}
          speed={0.01}
          particleBaseSize={180}
          moveParticlesOnHover={false}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>
    </>
  );
};

export default Background;

