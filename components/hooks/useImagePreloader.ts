"use client";

import { useEffect, useState } from "react";

export function useImagePreloader(frameCount: number) {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [progress, setProgress] = useState(0);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        const loadNext = (index: number) => {
            if (index >= frameCount) {
                setImages(loadedImages);
                setLoaded(true);
                return;
            }

            const img = new Image();
            img.src = `/car_frames/frame_${index}.jpg`;
            img.onload = () => {
                loadedImages[index] = img;
                loadedCount++;
                setProgress(Math.round((loadedCount / frameCount) * 100));
                loadNext(index + 1);
            };
            // Handle error by skipping or retrying (skipping for now to avoid hang)
            img.onerror = () => {
                console.error(`Failed to load frame_${index}.jpg`);
                loadedCount++;
                loadNext(index + 1);
            }
        };

        loadNext(0);
    }, [frameCount]);

    return { images, progress, loaded };
}
