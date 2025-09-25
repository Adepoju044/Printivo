function Header() {
  return (
    <header className="flex justify-around">
      <ul className="hidden gap-10 md:flex">
        <li>Cost Calculator</li>
        <li>Discover Stories</li>
        <li>Track Orders</li>
      </ul>
      <div className="text-start">
        <p className="hidden md:font-bold md:block">Need heip? Call:</p>
        <span className="block md:inline-block text-blue-400">
          +2347069000083
        </span>
        <span className="option hidden md:inline-block md:gap-1.5 font-bold">
          {" "}
          or{" "}
        </span>
        <span className="text-blue-400">+2349035000505</span>
      </div>
      <img src="/img/whatsapp.svg" alt="whatsapp" />
      <div className="inline-block">
        <button className="btn flex items-center text-center gap-2 border border-gray-300 rounded-full text-sm font-medium shadow-sm hover:bg-gray-100 transition">
          <img src="/img/nigeria-flag.svg" alt="flag"></img>
          <span className="text-center">Nigeria</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
