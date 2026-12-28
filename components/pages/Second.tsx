"use client";

import { useEffect, useRef } from "react";

export default function SecondPage() {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        const video = videoRef.current;

        if (!video) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            },
            {
                threshold: 0.5,
            }
        );

        observer.observe(video);

        return () => observer.disconnect();
    }, []);

    return (
        <div className="flex min-h-screen py-4 px-2 bg-gray-950/95 flex-col">
            <p className="text-xl text-center font-medium text-white mb-4">Assista ao vídeo abaixo para conhecer o QUICK BURN:</p>
            <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
                poster="/video-cover.jpg"
            >
                <source src="/video.mp4" type="video/mp4" />
            </video>
        </div>
    );
}