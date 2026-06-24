export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 w-full p-4 z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-blue-600">
            Santiago
          </span>{" "}
          <span className="font-semibold text-gray-800">
            Bernabeu
          </span>
          . All rights reserved.
        </p>

        <p className="text-xs text-gray-500">
          Designed & Developed by{" "}
          <span className="font-medium text-gray-800">
            PinCode
          </span>
        </p>
      </div>
    </footer>
  );
}