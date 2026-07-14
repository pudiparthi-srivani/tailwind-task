function Page041() {
  return (
    <section className="bg-[#eef4f1] pt-24">

      <div className="max-w-7xl mx-auto text-center">

        <span className="inline-block bg-[#d9ece7] text-teal-700 text-sm font-semibold px-5 py-2 rounded-full">
          ● PRICING
        </span>

        <h1 className="text-[60px] font-bold mt-8 text-gray-900">
          Simple,{" "}
          <span className="italic text-teal-600 font-serif">
            transparent
          </span>{" "}
          pricing
        </h1>

        <p className="text-lg text-gray-500 mt-5">
          No hidden fees. No surprise overages. Cancel anytime.
        </p>

        <div className="flex justify-center items-center gap-4 mt-10">

          <span className="font-medium text-teal-700">
            Monthly
          </span>

          <label className="relative inline-flex items-center cursor-pointer">

            <input
              type="checkbox"
              defaultChecked
              className="sr-only peer"
            />

            <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-teal-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:w-5 after:h-5 after:rounded-full after:transition-all peer-checked:after:translate-x-5">
            </div>

          </label>

          <span className="font-medium text-gray-700">
            Annual
          </span>

          <span className="bg-[#d9ece7] text-teal-700 text-sm font-semibold px-4 py-2 rounded-full">
            Save 35%
          </span>

        </div>

      </div>

    </section>
  );
}

export default Page041;