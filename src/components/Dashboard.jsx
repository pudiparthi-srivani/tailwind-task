function Dashboard() {
  return (
    <div className="flex justify-between items-center max-w-7xl mx-auto px-10 pt-16 ml-170 mt-[-680px] ">
    <div className="relative w-140 h-[350px]  flex justify-center">

     
      <div className="bg-white w-[620px] rounded-[30px] shadow-xl overflow-hidden">


  <div className="h-[40px] border-b border-gray-200 flex items-center px-6 bg-[#edf5f3]">
    <div className="flex gap-3">
      <span className="w-3 h-3 rounded-full bg-red-400"></span>
      <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
      <span className="w-3 h-3 rounded-full bg-green-500"></span>
    </div>
  </div>

  
  <div className="p-6">
    <h2 className="text-[16px] font-medium">
      Team Performance
    </h2>
  </div>

       
        <div className="flex items-end justify-center h-44 mt-[-50px] gap-5">

          <div className="w-12 h-5 bg-teal-200 rounded-t-lg mt-[-150px]"></div>

          <div className="w-12 h-12 bg-teal-300 rounded-t-lg"></div>

          <div className="w-12 h-4 bg-teal-400 rounded-t-lg"></div>

          <div className="w-12 h-20 bg-teal-500 rounded-t-lg"></div>

          <div className="w-12 h-8 bg-teal-300 rounded-t-lg"></div>

          <div className="w-12 h-24 bg-teal-700 rounded-t-lg"></div>

          <div className="w-12 h-16 bg-teal-500 rounded-t-lg"></div>

          <div className="w-12 h-10 bg-teal-400 rounded-t-lg"></div>

        </div>

        

        <div className="grid grid-cols-3 gap-4 p-4 ">

          <div className="bg-gray-50 rounded-2xl p-2 ">
            <h2 className="text-xl font-bold">94%</h2>
            <p className="text-gray-500 text-sm">Task Rate</p>
            <span className="text-teal-600 font-semibold">+12%</span>
          </div>

          <div className="bg-gray-50 rounded-2xl p-2 ">
            <h2 className="text-xl font-bold">2.4k</h2>
            <p className="text-gray-500 text-sm">Active Users</p>
            <span className="text-teal-600 font-semibold">+8%</span>
          </div>

          <div className="bg-gray-50 rounded-2xl p-2 ">
            <h2 className="text-xl font-bold">18h</h2>
            <p className="text-gray-500 text-sm">Saved / week</p>
            <span className="text-teal-600 font-semibold">+24%</span>
          </div>

        </div>

      </div>

     

      <div className="absolute -right-10 w-40 top-4 bg-teal-600 rounded-2xl shadow-lg py-4 ">

        <h2 className="text-lg font-bold text-white ml-10">
          ↑ 34%
        </h2>

        <p className="text-white text-m ml-5">
          Output this week
        </p>

      </div>

  

      <div className="absolute -left-5 bottom-[-35px] bg-white rounded-2xl shadow-lg px-5 py-4 flex items-center gap-4 w-60 h-15 ">

        <div className="w-8 h-8 rounded-xl bg-teal-600 flex items-center justify-center text-white text-xl">
          ✦
        </div>

        <div>
          <h4 className=" text-[12px] font-bold">
            New integration
          </h4>

          <p className="text-gray-500 text-[12px]">
            Slack connected · just now
          </p>
        </div>

      </div>

    </div>
    </div>
  );
}

export default Dashboard;