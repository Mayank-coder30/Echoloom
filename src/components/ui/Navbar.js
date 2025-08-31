export default function Navbar() {
  return (
    <nav className="backdrop-blur-md bg-white/95 shadow-lg text-[#232323] font-tarif flex items-center px-8 py-3 justify-between rounded-2xl mx-auto w-[96%] border-2 border-[#b6d6e7] fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-3">
        <span className="text-[#e7a6b6] text-2xl font-bold tracking-wide">☠️ <span className='font-tarif'>EchoLoom</span></span>
      </div>
      <ul className="flex gap-2 text-lg items-center">
        <li>
          <a href="/" className="px-4 py-2 rounded-md hover:bg-[#b6d6e7]/30 hover:text-[#232323] transition font-semibold flex items-center h-10">Home</a>
        </li>
        <li>
          <a href="/about" className="px-4 py-2 rounded-md hover:bg-[#b6d6e7]/30 hover:text-[#232323] transition font-semibold flex items-center h-10">About</a>
        </li>
        <li>
          <a href="/learn" className="px-4 py-2 rounded-md hover:bg-[#b6d6e7]/30 hover:text-[#232323] transition font-semibold flex items-center h-10">Learn</a>
        </li>
        <li>
          <a
            href="/auth/login"
            className="bg-[#b6d6e7] text-[#232323] px-5 py-2 rounded-xl font-bold transition-all duration-300 hover:scale-105 hover:bg-[#e7a6b6] hover:text-[#232323] focus:outline-none focus:ring-2 focus:ring-[#b6d6e7] flex items-center h-10"
            style={{ minWidth: '90px', textAlign: 'center' }}
          >
            Login
          </a>
        </li>
      </ul>
    </nav>
  );
}
