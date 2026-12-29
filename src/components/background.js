import backgroundImage from "./_img/bg.svg"
export function Background({ children, fullScreen = false, height = fullScreen ? "100%" : "auto", minHeight = "100%" }) {
  return (
    <div className={`self-start flex ${fullScreen ? "flex-col w-full px-4 pt-8 pb-20" : "justify-center items-center py-8"}`} style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "bottom",
      backgroundSize: "cover",
      backgroundAttachment: "fixed",
      height: height,
      minHeight: minHeight,
    }}>
      {children}
    </div >
  );
}
