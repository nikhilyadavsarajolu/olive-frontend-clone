const Footer = () => {
  return (
    <div className="bg-[#1f3d2b] text-white pt-24 pb-10 px-6">

      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between gap-16">

          {/* LEFT */}
          <div className="max-w-md">
            <h1 className="text-2xl font-semibold mb-4">Olive</h1>
            <p className="text-green-200 text-sm leading-relaxed">
              Making grocery shopping safer by helping you understand
              what’s really inside your food.
            </p>
          </div>

          {/* RIGHT LINKS */}
          <div className="flex gap-16 text-sm">

            <div>
              <p className="font-medium mb-3">Product</p>
              <p className="text-green-200 mb-2 cursor-pointer">Features</p>
              <p className="text-green-200 mb-2 cursor-pointer">Pricing</p>
              <p className="text-green-200 cursor-pointer">Download</p>
            </div>

            <div>
              <p className="font-medium mb-3">Company</p>
              <p className="text-green-200 mb-2 cursor-pointer">About</p>
              <p className="text-green-200 mb-2 cursor-pointer">Blog</p>
              <p className="text-green-200 cursor-pointer">Careers</p>
            </div>

            <div>
              <p className="font-medium mb-3">Support</p>
              <p className="text-green-200 mb-2 cursor-pointer">Help Center</p>
              <p className="text-green-200 mb-2 cursor-pointer">Contact</p>
              <p className="text-green-200 cursor-pointer">Privacy</p>
            </div>

          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-green-800 mt-16 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-green-200">

          <p>© 2026 Olive App</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <p className="cursor-pointer">Terms</p>
            <p className="cursor-pointer">Privacy</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Footer;