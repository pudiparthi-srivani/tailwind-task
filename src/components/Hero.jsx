function Hero() {
  return (
    <div className="bg-sky-100 h-[700px]">
    <div className="w-1/2 pt-20 ml-35 ">

      <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-200">

        <div className="w-5 h-5 bg-teal-700 rounded-full flex items-center justify-center ml-[-10px]">
        <span className="text-white text-sm">✦</span>
        </div>
        <span className="text-gray-600 text-sm">
          Rated
        </span>

        <span className="text-teal-700 font-semibold text-sm">
          #1 Productivity SaaS
        </span>

        <span className="text-gray-600 text-sm">
          of 2024
        </span>

      </div>

      

      <h1 className="text-[60px] font-bold leading-none mt-8 text-gray-900">
        Your workflow,
      </h1>

      <h2 className="text-[60px] italic font-semibold text-teal-600 leading-none">
        finally clear.
      </h2>

     

      <p className="text-gray-500 text- leading-8 mt-8 w-[450px]">
        Clearwave unifies your team's projects, data, and communication into one calm,
        focused surface. Less noise, more done.
      </p>

      

      <div className="flex gap-5 mt-10 h-10">

        <button className="w-[230px] bg-teal-700 text-white rounded-full hover:bg-teal-800 transition duration-300 flex items-center justify-center text-center font-medium text-[16px]">
         Start Free – No Card →
        </button>

        <button className="      flex items-center gap-3 border border-[#1A7A6E] px-8 py-4 rounded-full bg-sky-100 hover:bg-gray-100 transition">

          <span className="w-4 h-8 bg-sky-100 rounded-full flex items-center justify-center">
            ▶
          </span>

          See it in action

        </button>

      </div>

      

      <div className="flex items-center gap-6 mt-12 text-gray-600">

        <span>🏅 SOC 2 Certified</span>

        <span className="w-px h-6 bg-gray-300"></span>

        <span>⚡ 99.9% uptime SLA</span>

        <span className="w-px h-6 bg-gray-300"></span>

        <span>👥 50k+ Teams</span>

      </div>

    </div>
    </div> 
  );
}

export default Hero;