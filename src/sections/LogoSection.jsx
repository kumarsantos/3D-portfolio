import { logoIconsList } from "../constants";

const LogoIcon = ({ icon }) => {
  return (
    <div className="flex-none flex-center marquee-item">
      <img
        src={icon.imgPath}
        alt={icon}
        className="h-12 md:h-16 object-contain"
      />
    </div>
  );
};

const LogoSection = () => {
  return (
    <div className="md:my-20 my-10 relative">
      <div className="gradient-edges" />
      <div className="gradient-edges" />
      <div className="marquee h-52">
        <div className="marquee-box md:gap-12 gap-5">
          {logoIconsList.map((icon, index) => (
            <LogoIcon icon={icon} key={`${icon.name}-${index}`} />
          ))}
          {logoIconsList.map((icon, index) => (
            <LogoIcon icon={icon} key={`${icon.name}-${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoSection;
