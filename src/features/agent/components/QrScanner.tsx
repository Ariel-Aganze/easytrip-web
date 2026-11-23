"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

type DetectorLike = { detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]> };
type DetectorCtor = new (opts: { formats: string[] }) => DetectorLike;

/**
 * Live QR scanner using the device camera. Prefers the native BarcodeDetector
 * (Chrome / Android) and falls back to jsQR (Safari / iOS). Calls onScan once
 * per distinct code; the parent unmounts it to stop the camera.
 */
export default function QrScanner({ onScan }: { onScan: (value: string) => void }) {
  const { t } = useI18n();
  const c = t.agent.checkIn;
  const videoRef = useRef<HTMLVideoElement>(null);
  const onScanRef = useRef(onScan);
  const [failure, setFailure] = useState<"denied" | "unavailable" | null>(null);

  useEffect(() => {
    onScanRef.current = onScan;
  });

  useEffect(() => {
    let stream: MediaStream | null = null;
    let timer: number | undefined;
    let stopped = false;
    let last = "";
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setFailure("unavailable");
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
      } catch (err) {
        if (!stopped) setFailure(err instanceof DOMException && err.name === "NotAllowedError" ? "denied" : "unavailable");
        return;
      }
      if (stopped) {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }
      const video = videoRef.current!;
      video.srcObject = stream;
      await video.play().catch(() => undefined);

      const Native = (globalThis as unknown as { BarcodeDetector?: DetectorCtor }).BarcodeDetector;
      const native = Native ? new Native({ formats: ["qr_code"] }) : null;
      const jsQR = native ? null : (await import("jsqr")).default;

      const tick = async () => {
        if (stopped) return;
        if (video.readyState >= 2 && ctx) {
          let value: string | null = null;
          if (native) {
            const codes = await native.detect(video).catch(() => []);
            value = codes[0]?.rawValue ?? null;
          } else if (jsQR) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0);
            const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
            value = jsQR(img.data, img.width, img.height, { inversionAttempts: "dontInvert" })?.data ?? null;
          }
          if (value && value !== last) {
            last = value;
            navigator.vibrate?.(80);
            onScanRef.current(value);
          }
        }
        timer = window.setTimeout(tick, 250);
      };
      tick();
    }

    start();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      stream?.getTracks().forEach((tr) => tr.stop());
    };
  }, []);

  if (failure) {
    return (
      <div className="flex items-start gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 font-body-sm text-body-sm text-on-surface-variant">
        <span className="material-symbols-outlined text-[18px]">no_photography</span>
        {failure === "denied" ? c.cameraDenied : c.cameraUnavailable}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-inverse-surface">
      <video ref={videoRef} playsInline muted className="aspect-square w-full object-cover" aria-label={c.cameraLabel} />
      <div className="pointer-events-none absolute inset-[18%] rounded-2xl border-4 border-white/80" />
      <p className="absolute inset-x-0 bottom-3 text-center font-label-lg text-label-lg text-white drop-shadow">{c.pointCamera}</p>
    </div>
  );
}
