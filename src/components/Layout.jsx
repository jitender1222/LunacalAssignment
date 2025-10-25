export default function Layout({ children }) {
  return (
    <div className="bg-[#1E1F2B] min-h-screen flex justify-end items-center px-10 text-white">
      {/* Left half empty but responsive */}
      <div className="flex-1 hidden lg:block"></div>

      {/* Right side widgets */}
      <div className="flex flex-col gap-6 w-full max-w-2xl">{children}</div>
    </div>
  );
}
