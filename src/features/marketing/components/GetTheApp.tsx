export default function GetTheApp() {
  return (
    <section id="app" className="border-t border-outline-variant/20 bg-surface-container-lowest py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative flex flex-col items-center justify-between gap-12 overflow-hidden rounded-3xl bg-primary p-8 text-on-primary md:p-16 lg:flex-row">
          <div className="z-10 max-w-xl space-y-6">
            <span className="inline-block rounded-full bg-primary-fixed px-3.5 py-1.5 font-label-sm text-label-sm font-semibold text-on-primary-fixed">
              Always with you
            </span>
            <h2 className="font-headline-lg text-headline-lg tracking-tight text-white">
              Your tickets, in your pocket
            </h2>
            <p className="font-body-lg text-body-lg text-white/80">
              Book on the go, keep every QR ticket offline, and get trip reminders by SMS. Coming
              soon for Android and iOS.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* FIXED: Added opening a tag here */}
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-on-surface transition-colors hover:bg-surface-container-lowest"
              >
                <span className="material-symbols-outlined text-[24px]">phone_iphone</span>
                <span className="text-left">
                  <span className="block text-[10px] font-bold uppercase leading-none text-on-surface-variant">
                    Download on
                  </span>
                  <span className="font-title-lg text-[15px] leading-tight">App Store</span>
                </span>
              </a>
              
              {/* FIXED: Added opening a tag here */}
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-on-surface transition-colors hover:bg-surface-container-lowest"
              >
                <span className="material-symbols-outlined text-[24px]">android</span>
                <span className="text-left">
                  <span className="block text-[10px] font-bold uppercase leading-none text-on-surface-variant">
                    Get it on
                  </span>
                  <span className="font-title-lg text-[15px] leading-tight">Google Play</span>
                </span>
              </a>
            </div>
          </div>

          {/* sample offline card */}
          <div className="z-10 w-full max-w-sm rounded-2xl border border-white/20 bg-white p-6 text-on-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <span className="font-label-md text-label-md font-bold text-primary">Offline boarding pass</span>
              <span className="material-symbols-outlined text-[20px] text-primary">cloud_off</span>
            </div>
            <div className="py-4 text-center">
              <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-xl bg-on-surface p-2">
                <div className="grid h-full w-full grid-cols-4 gap-1 bg-surface-container-lowest p-2">
                  <div className="col-span-2 row-span-2 bg-on-surface" />
                  <div className="bg-on-surface" />
                  <div className="bg-on-surface" />
                  <div className="bg-on-surface" />
                  <div className="bg-on-surface" />
                  <div className="col-span-2 row-span-2 bg-on-surface" />
                </div>
              </div>
              <span className="mt-3 block font-title-lg text-[16px] text-on-surface">
                Scan at the boarding gate
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">Sample · Goma → Kigali</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
