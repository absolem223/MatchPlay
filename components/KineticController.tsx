"use client";
import React, { useEffect, useRef, useState } from "react";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";
import { emitKineticGesture, emitKineticSync } from "@/lib/kinetic-events";

export function KineticController() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const recognizerRef = useRef<GestureRecognizer | null>(null);
    const [active, setActive] = useState(false);
    const requestRef = useRef<number>();

    useEffect(() => {
        const checkEnabled = () => {
            const enabled = localStorage.getItem("matchplay_kinetic") === "true";
            setActive(enabled);
        };
        checkEnabled();
        window.addEventListener("storage", checkEnabled);
        window.addEventListener("matchplay_kinetic_update", checkEnabled);
        return () => {
            window.removeEventListener("storage", checkEnabled);
            window.removeEventListener("matchplay_kinetic_update", checkEnabled);
        };
    }, []);

    useEffect(() => {
        const stopCamera = () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
        };

        if (!active) {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            stopCamera();
            return;
        }

        const init = async () => {
            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
            );
            recognizerRef.current = await GestureRecognizer.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
                    delegate: "GPU"
                },
                runningMode: "VIDEO",
                numHands: 1
            });
            startCamera();
        };

        const startCamera = async () => {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.addEventListener("loadeddata", predict);
                }
            }
        };

        const predict = () => {
            if (!videoRef.current || !recognizerRef.current || !active) return;

            const now = Date.now();
            const results = recognizerRef.current.recognizeForVideo(videoRef.current, now);

            if (results.gestures.length > 0) {
                const gesture = results.gestures[0][0].categoryName;
                if (gesture === "Open_Palm") emitKineticGesture("PALM");
                else if (gesture === "Thumb_Up") emitKineticGesture("THUMB_UP");
                // "Hush" is harder with default models, but we can detect hand near face
            }

            // Head tracking simulation via landmarks (approximate)
            if (results.landmarks.length > 0) {
                const hand = results.landmarks[0];
                const x = (hand[0].x - 0.5) * 20; // rotation shift
                const y = (hand[0].y - 0.5) * 20;
                emitKineticSync({ x, y });
            }

            requestRef.current = requestAnimationFrame(predict);
        };

        init();
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            stopCamera();
        };
    }, [active]);

    return (
        <video
            ref={videoRef}
            className="hidden"
            autoPlay
            playsInline
            muted
        />
    );
}
