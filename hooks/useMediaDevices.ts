"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const useMediaDevices = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isMute, setIsMute] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Release camera and microphone
  const stopMedia = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Request camera and microphone access
  useEffect(() => {
    let isCancelled = false;

    const initializeMedia = async () => {
      try {
        setIsLoading(true);
        setError(null);

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "Camera and microphone access is unavailable."
          );
        }

        const stream =
          await navigator.mediaDevices.getUserMedia({
            video: {
              width: { ideal: 1280 },
              height: { ideal: 720 },
              facingMode: "user",
            },
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });

        // Handle unmount while permission is pending
        if (isCancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        setIsVideoOn(true);
        setIsMute(false);
        setIsReady(true);
      } catch (err) {
        if (isCancelled) return;

        if (err instanceof Error) {
          switch (err.name) {
            case "NotAllowedError":
              setError(
                "Please allow camera and microphone permissions."
              );
              break;

            case "NotFoundError":
              setError("Camera or microphone not found.");
              break;

            case "NotReadableError":
              setError("Camera or microphone is unavailable or in use.");
              break;

            default:
              setError(err.message);
          }
        } else {
          setError("Unable to access media devices.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    initializeMedia();

    return () => {
      isCancelled = true;
      stopMedia();
    };
  }, [stopMedia]);

  // Mute / Unmute microphone
  const handleMute = () => {
    const audioTrack =
      streamRef.current?.getAudioTracks()[0];

    if (!audioTrack) return;

    audioTrack.enabled = !audioTrack.enabled;

    setIsMute(!audioTrack.enabled);
  };

  // Camera On / Off
  const handleCamera = () => {
    const videoTrack =
      streamRef.current?.getVideoTracks()[0];

    if (!videoTrack) return;

    videoTrack.enabled = !videoTrack.enabled;

    setIsVideoOn(videoTrack.enabled);
  };

  return {
    videoRef,
    streamRef,
    isMute,
    isVideoOn,
    isLoading,
    isReady,
    error,
    handleMute,
    handleCamera,
    stopMedia,
  };
};

export default useMediaDevices;