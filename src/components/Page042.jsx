function Page042() {
  return (
    <section className="bg-[#eef4f1] py-20">

      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-8">

        {/* Starter */}

        <div className="bg-white rounded-3xl p-8 shadow-sm">

          <h5 className="uppercase tracking-widest text-gray-500 text-sm font-semibold">
            Starter
          </h5>

          <div className="mt-6 flex items-end">

            <span className="text-2xl">$</span>

            <span className="text-6xl font-bold">
              20
            </span>

            <span className="ml-2 text-gray-500">
              / mo
            </span>

          </div>

          <p className="text-gray-500 mt-6 leading-8">
            For individuals and small teams getting started with structured workflows.
          </p>

          <hr className="my-8" />

          <ul className="space-y-5 text-gray-700">

            <li>✓ Up to 5 team members</li>
            <li>✓ 10 active dashboards</li>
            <li>✓ Basic automations (50/mo)</li>
            <li>✓ 7-day data history</li>
            <li>✓ Email support</li>

          </ul>

          <button className="w-full mt-10 border border-teal-700 text-teal-700 py-4 rounded-full font-semibold">
            Start Free Trial
          </button>

        </div>

        {/* Professional */}

        <div className="bg-[#0f2d2b] rounded-3xl p-8 relative text-white">

          <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#21554e] px-5 py-2 rounded-full text-xs font-semibold">
            MOST POPULAR
          </span>

          <h5 className="uppercase tracking-widest text-gray-300 text-sm font-semibold mt-5">
            Professional
          </h5>

          <div className="mt-6 flex items-end">

            <span className="text-2xl">$</span>

            <span className="text-6xl font-bold">
              60
            </span>

            <span className="ml-2 text-gray-300">
              / mo
            </span>

          </div>

          <p className="text-gray-300 mt-6 leading-8">
            For growing teams that need powerful automation and advanced reporting.
          </p>

          <hr className="my-8 border-gray-700" />

          <ul className="space-y-5">

            <li>✓ Up to 25 team members</li>
            <li>✓ Unlimited dashboards</li>
            <li>✓ Advanced automations</li>
            <li>✓ 90-day data history</li>
            <li>✓ Priority chat support</li>
            <li>✓ Mobile app access</li>

          </ul>

          <button className="w-full mt-10 bg-teal-600 py-4 rounded-full font-semibold">
            Start Free Trial
          </button>

        </div>

        {/* Enterprise */}

        <div className="bg-white rounded-3xl p-8 shadow-sm">

          <h5 className="uppercase tracking-widest text-gray-500 text-sm font-semibold">
            Enterprise
          </h5>

          <div className="mt-6 flex items-end">

            <span className="text-2xl">$</span>

            <span className="text-6xl font-bold">
              150
            </span>

            <span className="ml-2 text-gray-500">
              / mo
            </span>

          </div>

          <p className="text-gray-500 mt-6 leading-8">
            For large organizations with custom requirements and compliance needs.
          </p>

          <hr className="my-8" />

          <ul className="space-y-5 text-gray-700">

            <li>✓ Unlimited members</li>
            <li>✓ Custom integrations & API</li>
            <li>✓ SSO & advanced permissions</li>
            <li>✓ Unlimited data history</li>
            <li>✓ Dedicated success manager</li>
            <li>✓ SOC 2 & compliance reports</li>

          </ul>

          <button className="w-full mt-10 border border-teal-700 text-teal-700 py-4 rounded-full font-semibold">
            Contact Sales
          </button>

        </div>

      </div>

    </section>
  );
}

export default Page042;