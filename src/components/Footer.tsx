export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 shadow-sm mt-auto">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
        <span>© {new Date().getFullYear()} Made by Mouhcine</span>
        <a
          href="mailto:mouhcinedafiaa@gmail.com"
          className="text-blue-600 hover:underline mt-2 md:mt-0"
        >
          mouhcinedafiaa@gmail.com
        </a>
      </div>
    </footer>
  );
}
