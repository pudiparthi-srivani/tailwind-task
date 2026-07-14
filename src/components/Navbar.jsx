function Navbar() {
  return (
    <div className="flex items-center justify-between px-25 py-3 bg-sky-100">

   
      <h1 className="text-xl font-[630]">
        <span className="text-black">clear</span>
        <span className="text-teal-600  py-1 rounded-full">
          wave
        </span>
      </h1>

    
      <ul className="flex gap-10 text-small  text-gray-700">
        <li className="cursor-pointer hover:text-teal-600">App</li>
        <li className="cursor-pointer hover:text-teal-600">Features</li>
        <li className="cursor-pointer hover:text-teal-600">Pricing</li>
        <li className="cursor-pointer hover:text-teal-600">Reviews</li>
        <li className="cursor-pointer hover:text-teal-600">FAQ</li>
      </ul>

      <div className="flex items-center gap-6">
        <a href="#" className="text-gray-700 hover:text-teal-600">
          Sign in
        </a>

        <button className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 transition">
          Start Free Trial
        </button>
      </div>
 
    </div>
  );
}

export default Navbar;