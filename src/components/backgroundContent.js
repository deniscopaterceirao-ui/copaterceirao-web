export function BackgroundContent({ children, fullScreen = false }) {
  return (
    <div
      className={`rounded-xl bg-white py-8 px-4 h-fit flex flex-col ${
        fullScreen ? "w-full mb-8 mt-2" : ""
      }`}
    >
      {children}
    </div>
  );
}
