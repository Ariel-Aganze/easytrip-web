"use client";

import { useState } from "react";

export default function Hero() {
  const [mode, setMode] = useState<"bus" | "private">("bus");

  function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    // Later: read the fields and navigate to /search with query params.
  }

  return (
    <section className="relative overflow-hidden border-b border-outline-variant/20 bg-surface pt-12 pb-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: copy + search card */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
                <span className="h-2 w-2 animate-ping rounded-full bg-primary" />
                <span>Connecting East &amp; Central Africa</span>
              </div>
              <h1 className="font-display-xl text-display-xl-mobile tracking-tight text-on-surface md:text-display-xl">
                Go anywhere across the region — booked in seconds.
              </h1>
              <p className="max-w-xl font-body-lg text-body-lg text-on-surface-variant">
                Compare regional buses, minibuses and private taxis across DRC, Rwanda, Uganda &amp;
                Kenya. Pay by Mobile Money and get an instant QR e-ticket.
              </p>
            </div>

            {/* Search card */}
            <div className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-[0_8px_24px_-4px_rgba(10,10,11,0.08),0_2px_6px_-1px_rgba(10,10,11,0.04)] md:p-8">
              {/* Mode tabs */}
              <div className="mb-6 flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                <button
                  type="button"
                  onClick={() => setMode("bus")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label-md text-label-md transition-colors ${
                    mode === "bus"
                      ? "bg-on-surface text-on-primary"
                      : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">directions_bus</span>
                  Bus &amp; Minibus
                </button>
                <button
                  type="button"
                  onClick={() => setMode("private")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label-md text-label-md transition-colors ${
                    mode === "private"
                      ? "bg-on-surface text-on-primary"
                      : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">local_taxi</span>
                  Private taxi
                </button>
              </div>

              <form className="space-y-4" onSubmit={handleSearch}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* From */}
                  <div>
                    <label htmlFor="from" className="mb-1 ml-3 block font-label-sm text-label-sm text-on-surface-variant">
                      Origin
                    </label>
                    <div className="flex items-center rounded-full border border-transparent bg-surface-container-low px-4 py-3 transition-all focus-within:border-on-surface focus-within:bg-surface-container-lowest">
                      <span className="mr-3 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                      <input
                        id="from"
                        type="text"
                        defaultValue="Goma, DRC"
                        placeholder="Departure city"
                        className="w-full border-none bg-transparent p-0 text-[16px] text-on-surface focus:ring-0"
                      />
                    </div>
                  </div>
                  {/* To */}
                  <div>
                    <label htmlFor="to" className="mb-1 ml-3 block font-label-sm text-label-sm text-on-surface-variant">
                      Destination
                    </label>
                    <div className="flex items-center rounded-full border border-transparent bg-surface-container-low px-4 py-3 transition-all focus-within:border-on-surface focus-within:bg-surface-container-lowest">
                      <span className="mr-3 h-2.5 w-2.5 shrink-0 rounded-full bg-on-surface" />
                      <input
                        id="to"
                        type="text"
                        defaultValue="Kigali, Rwanda"
                        placeholder="Arrival city"
                        className="w-full border-none bg-transparent p-0 text-[16px] text-on-surface focus:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Date */}
                  <div>
                    <label htmlFor="date" className="mb-1 ml-3 block font-label-sm text-label-sm text-on-surface-variant">
                      Travel date
                    </label>
                    <div className="flex items-center rounded-full border border-transparent bg-surface-container-low px-4 py-3 transition-all focus-within:border-on-surface focus-within:bg-surface-container-lowest">
                      <span className="material-symbols-outlined mr-3 shrink-0 text-outline">calendar_today</span>
                      <input
                        id="date"
                        type="text"
                        placeholder="Add a date"
                        className="w-full border-none bg-transparent p-0 text-[15px] text-on-surface focus:ring-0"
                      />
                    </div>
                  </div>
                  {/* Passengers */}
                  <div>
                    <label htmlFor="passengers" className="mb-1 ml-3 block font-label-sm text-label-sm text-on-surface-variant">
                      Passengers
                    </label>
                    <div className="flex items-center rounded-full border border-transparent bg-surface-container-low px-4 py-3 transition-all focus-within:border-on-surface focus-within:bg-surface-container-lowest">
                      <span className="material-symbols-outlined mr-3 shrink-0 text-outline">group</span>
                      <input
                        id="passengers"
                        type="text"
                        defaultValue="1 passenger"
                        className="w-full border-none bg-transparent p-0 text-[15px] text-on-surface focus:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                  <div className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
                    <span className="h-2 w-2 rounded-full bg-secondary-container" />
                    <span>Compare every operator on your route</span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-3.5 font-title-lg text-[16px] text-on-primary shadow-md transition-all hover:bg-primary-container active:scale-[0.98] sm:w-auto"
                  >
                    <span>Search trips</span>
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: sample boarding-pass preview */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-xl">
              <div className="route-dots pointer-events-none absolute inset-0 opacity-40" />

              {/* header */}
              <div className="relative z-10 flex items-center justify-between border-b border-outline-variant/20 pb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
                    <span className="material-symbols-outlined">confirmation_number</span>
                  </div>
                  <div>
                    <h3 className="font-title-lg text-title-lg text-on-surface">Sample e-ticket</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Goma → Kigali · Bus VIP</p>
                  </div>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary-fixed/40 px-2.5 py-1 font-label-sm text-label-sm text-on-primary-fixed-variant">
                  Preview
                </span>
              </div>

              {/* route A -> B */}
              <div className="relative z-10 py-6">
                <div className="relative flex items-start justify-between">
                  <div className="absolute left-6 right-6 top-3 h-0.5 border-t-2 border-dashed border-primary" />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="h-7 w-7 rounded-full border-4 border-primary bg-surface-container-lowest shadow-sm" />
                    <span className="mt-2 font-title-lg text-[17px] text-on-surface">Goma</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">07:00</span>
                  </div>
                  <div className="relative z-10 mt-0.5 rounded-full bg-secondary-fixed px-3 py-1 font-label-sm text-label-sm text-on-secondary-fixed shadow-sm">
                    3h 30m
                  </div>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="h-7 w-7 rounded-full border-4 border-on-surface bg-surface-container-lowest shadow-sm" />
                    <span className="mt-2 font-title-lg text-[17px] text-on-surface">Kigali</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">10:30</span>
                  </div>
                </div>
              </div>

              {/* seat details */}
              <div className="relative z-10 mb-6 grid grid-cols-3 gap-2 rounded-xl bg-surface-container-low p-3.5 text-center">
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">Passenger</span>
                  <span className="font-label-md text-label-md text-on-surface">A. Mukamana</span>
                </div>
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">Seat</span>
                  <span className="font-title-lg text-[15px] text-primary">14 (Window)</span>
                </div>
                <div>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">Class</span>
                  <span className="font-label-md text-label-md text-on-surface">VIP</span>
                </div>
              </div>

              {/* QR row */}
              <div className="relative z-10 flex items-center justify-between rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-16 flex-wrap items-center justify-center gap-0.5 rounded-lg bg-on-surface p-1.5 shadow-inner">
                    <div className="h-5 w-5 rounded-sm bg-surface-container-lowest" />
                    <div className="h-3 w-3 rounded-sm bg-primary" />
                    <div className="h-3 w-3 rounded-sm bg-secondary-container" />
                    <div className="h-5 w-5 rounded-sm bg-surface-container-lowest" />
                  </div>
                  <div>
                    <span className="block font-label-md text-label-md text-on-surface">Offline QR pass</span>
                    <span className="block font-body-sm text-body-sm text-on-surface-variant">
                      Scan at the boarding gate
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 font-label-sm text-label-sm text-primary">
                      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                      Paid by Mobile Money
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-headline-md text-headline-md font-bold text-on-surface">$20.00</span>
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">incl. taxes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}