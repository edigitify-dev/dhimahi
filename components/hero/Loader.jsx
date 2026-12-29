"use client";
import { useEffect, useRef } from "react";

export default function Loader({ count }) {
    const sketch = useRef(null);

    useEffect(() => {
        sketch.current.playbackRate = 2; // 8s drawing finishes within the 4s counter
        sketch.current.play().catch(() => { });
    }, []);

    return (
        <>
            {/* multiply and slight brightening hide the video's off-white box */}
            <video ref={sketch} src="/videos/loader.mp4" muted playsInline preload="auto" aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 aspect-video w-[min(62vw,120svh)] max-w-none -translate-x-1/2 -translate-y-1/2 mix-blend-multiply [filter:brightness(1.04)] [transition:opacity_0.6s,filter_0.6s,visibility_0.6s] group-[:not([data-phase=load])]/hero:invisible group-[:not([data-phase=load])]/hero:opacity-0 group-[:not([data-phase=load])]/hero:[filter:brightness(1.04)_blur(16px)] max-md:top-[45%] max-md:w-[125vw]" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-[4vw] py-8 font-sans text-[#4a342c] group-[:not([data-phase=load])]/hero:hidden">
                <span className="text-2xl tracking-[0.35em]">DHIMAHI</span>
                <span className="text-[0.75rem] tracking-[0.3em] before:mr-5 before:inline-block before:h-px before:w-8 before:bg-current before:align-middle before:content-[''] max-md:hidden">LOADING EXPERIENCE</span>
            </div>
            <div className="absolute right-[3vw] bottom-[2vw] text-[length:clamp(5rem,13vw,13rem)] leading-none [transition:opacity_0.6s,filter_0.6s,visibility_0.6s] text-[#4a342c] group-[:not([data-phase=load])]/hero:invisible group-[:not([data-phase=load])]/hero:opacity-0 group-[:not([data-phase=load])]/hero:blur-lg">{count}%</div>
        </>
    );
}
