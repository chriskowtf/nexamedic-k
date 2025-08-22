"use client";
import React, { useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";
import dynamic from "next/dynamic";
import gsap from "gsap";

const ReactPlayer = dynamic(() => import("react-player"), {
  ssr: false,
  loading: () => <div>Loading player...</div>,
});

const ThreeScene = dynamic(() => Promise.resolve(ThreeSceneComponent), {
  ssr: false,
  loading: () => (
    <div style={{ width: "100%", height: "100vh", background: "#f0f0f0" }}>
      Loading 3D Scene...
    </div>
  ),
});

function VideoModel() {
  const gltf = useLoader(GLTFLoader, "/models/video9.glb");
  const videoRef = useRef(null);
  const mixerRef = useRef(null);
  const actionRef = useRef(null);
  const sceneRef = useRef(null);
  const { viewport } = useThree();
  const [gsapReady, setGsapReady] = useState(false);
  document.querySelector('#contact-video a').style.borderRadius = '0px 25px 25px 0px'
  useEffect(() => {
    const initGsap = async () => {
      if (typeof window === "undefined") return;

      try {
        const [gsapModule, scrollTriggerModule] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        gsapModule.default.registerPlugin(scrollTriggerModule.ScrollTrigger);
        setGsapReady(true);
      } catch (error) {
        console.error("Failed to load GSAP:", error);
      }
    };
    const timer = setTimeout(initGsap, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !gltf) return;

    try {
      const video = document.createElement("video");
      video.src = "/video/place-holder.mp4";
      video.crossOrigin = "anonymous";
      video.loop = false;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";

      const videoTexture = new THREE.VideoTexture(video);
      videoTexture.colorSpace = THREE.SRGBColorSpace;
      videoTexture.flipY = false;

      gltf.scene.traverse((child) => {
        if (child.isMesh && child.name === "Plane_4") {
          child.material = new THREE.MeshBasicMaterial({
            map: videoTexture,
            side: THREE.DoubleSide,
          });
        }
      });

      videoRef.current = video;
    } catch (error) {
      console.error("Error setting up video texture:", error);
    }
  }, [gltf]);

  useEffect(() => {
    if (!gsapReady || !gltf || typeof window === "undefined") return;

    let scrollTriggerInstance = null;

    const setupAnimation = async () => {
      try {
        const [gsapModule, scrollTriggerModule] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(gltf.scene);
          const clip = gltf.animations[0];
          const action = mixer.clipAction(clip);

          action.loop = THREE.LoopOnce;
          action.clampWhenFinished = true;
          action.paused = true;

          mixerRef.current = mixer;
          actionRef.current = action;

          scrollTriggerInstance = scrollTriggerModule.ScrollTrigger.create({
            trigger: ".videoScrub",
            start: "30% 60%",
            end: "30% 60%",
            toggleActions: "play reverse play reverse",
            pin: true,
            markers: false,
            onEnter: () => {
              if (action && !action.isRunning()) {
                action.reset();
                action.setLoop(THREE.LoopOnce, 1);
                action.clampWhenFinished = true;
                action.timeScale = 1.5;
                action.paused = false;
                action.play();
                gsap.to('.home-reel-video', { duration: .8, top: 280, left: '50%' }, "<+0.2")

                //                <div
                //   style={{
                //     width: "100vw",
                //     height: "100vh",
                //     position: "absolute",
                //     top: `-309px`,
                //     left: `52%`,
                //     transform: "translateX(-50%)",
                //     zIndex: 100,
                //   }}
                //   className="home-reel-video"
                // >
                //   style={{
                //     width: "100vw",
                //     height: "100vh",
                //     position: "absolute",
                //     top: `-280px`,
                //     left: `50%`,
                //     transform: "translateX(-50%)",
                //     zIndex: 100,
                //   }}
                //   className="home-reel-video"
                // >
              }

              if (sceneRef.current) {
                gsapModule.default.to(sceneRef.current.position, {
                  duration: 1,
                  z: 2,
                  ease: "power2.out",
                  onComplete() {
                    const btnElement = document.getElementById(
                      "home-reel-video-watch-btn",
                    );
                    if (btnElement) {
                      gsapModule.default.to(btnElement, {
                        scale: 1,
                        duration: 0.2,
                        ease: "power2.out",
                      });
                    }

                    if (videoRef.current?.readyState >= 2) {
                      videoRef.current.currentTime = 0;
                      videoRef.current
                        .play()
                        .catch((e) =>
                          console.log("Video autoplay prevented:", e),
                        );
                    }
                  },
                });
              }
            },

            onEnterBack: () => {
              if (action && !action.isRunning()) {
                action.setLoop(THREE.LoopOnce, 1);
                action.clampWhenFinished = true;
                action.timeScale = -1.5;
                action.paused = false;
                action.play();
                gsap.to('.home-reel-video', { duration: .8, top: -309, left: '52.05%' }, ">-1.2")

              }

              if (sceneRef.current) {
                gsapModule.default.to(sceneRef.current.position, {
                  z: 8,
                  duration: 1,
                  ease: "power2.inOut",
                });

                const btnElement = document.getElementById(
                  "home-reel-video-watch-btn",
                );
                if (btnElement) {
                  gsapModule.default.to(btnElement, {
                    scale: 0,
                    duration: 0.2,
                    ease: "power2.out",
                  });
                }
              }

              if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
              }
            },
            onLeaveBack: () => {
              if (action && !action.isRunning()) {
                action.setLoop(THREE.LoopOnce, 1);
                action.clampWhenFinished = true;
                action.timeScale = -1.5;
                action.paused = false;
                action.play();
                gsap.to('.home-reel-video', { duration: .8, top: -309, left: '52.05%' }, ">-1.2")

              }

              if (sceneRef.current) {
                gsapModule.default.to(sceneRef.current.position, {
                  z: 8,
                  duration: 1,
                  ease: "power2.inOut",
                });

                const btnElement = document.getElementById(
                  "home-reel-video-watch-btn",
                );
                if (btnElement) {
                  gsapModule.default.to(btnElement, {
                    scale: 0,
                    duration: 0.2,
                    ease: "power2.out",
                  });
                }
              }

              if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
              }
            },
          });
        }
        if (sceneRef.current && viewport.width > 0) {
          const scaleFactor = viewport.width / 18;
          sceneRef.current.scale.setScalar(scaleFactor);
        }
      } catch (error) {
        console.error("Error setting up animation:", error);
      }
    };

    setupAnimation();

    return () => {
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }
    };
  }, [gltf, gsapReady, viewport.width]);

  useFrame((_, delta) => {
    if (mixerRef.current) {
      try {
        mixerRef.current.update(delta);
      } catch (error) {
        console.error("Animation update error:", error);
      }
    }
  });

  if (!gltf) return null;

  return <primitive ref={sceneRef} object={gltf.scene} position={[0, -1, 8]} />;
}

function ThreeSceneComponent({ play }) {
  return (
    <Canvas
      camera={{ position: [0, 0, -6], fov: 70 }}
      onCreated={(state) => {
        state.gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        state.gl.setSize(window.innerWidth, window.innerHeight);
      }}
      onWebGLError={(error) => {
        console.error("WebGL Error:", error);
      }}
    >
      <ambientLight intensity={1} />
      <Suspense fallback={null}>
        <VideoModel play={play} />
      </Suspense>
    </Canvas>
  );
}

export const useMouseFollow = (size = 50) => {
  const ref = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const el = ref.current;
    if (!el) return;

    const onMove = async (e) => {
      try {
        const gsapModule = await import("gsap");

        let x = e.clientX;
        let y = e.clientY;
        if (e.touches) {
          x = e.touches[0].clientX;
          y = e.touches[0].clientY;
        }

        gsapModule.default.to(el, {
          x: x - size * 1.5,
          y: y - size * 1.5,
          duration: 0.2,
          ease: "power2.out",
        });
      } catch (error) {
        console.error("Mouse follow error:", error);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, [size]);

  return ref;
};

export function VideoSuper() {
  const [playVideo, setPlayVideo] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const buttonRef = useMouseFollow();
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const showVideo = async () => {
    if (!isClient) return;

    try {
      const gsapModule = await import("gsap");

      if (buttonRef.current) {
        gsapModule.default.to(buttonRef.current, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
          onStart: () => {
            if (buttonRef.current) {
              buttonRef.current.style.pointerEvents = "all";
            }
          },
        });
      }

      const videoPlayElement = document.querySelector(".videoPlay");
      if (videoPlayElement) {
        gsapModule.default.to(videoPlayElement, {
          opacity: 1,
          pointerEvents: "all",
          duration: 0.3,
          ease: "power2.out",
        });
      }

      setVideoVisible(true);
    } catch (error) {
      console.error("Show video error:", error);
    }
  };

  const hideVideo = async () => {
    if (!isClient) return;

    try {
      const gsapModule = await import("gsap");

      if (buttonRef.current) {
        gsapModule.default.to(buttonRef.current, {
          scale: 0,
          duration: 0.3,
          ease: "power2.out",
          onComplete: () => {
            if (buttonRef.current) {
              buttonRef.current.style.pointerEvents = "none";
            }
          },
        });
      }

      const videoPlayElement = document.querySelector(".videoPlay");
      if (videoPlayElement) {
        gsapModule.default.to(videoPlayElement, {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.3,
          ease: "power2.out",
        });
      }

      setVideoVisible(false);
    } catch (error) {
      console.error("Hide video error:", error);
    }
  };

  if (!isClient) return;

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "absolute",
        top: `-309px`,
        left: `52.05%`,
        transform: "translateX(-50%)",
        zIndex: 100,
      }}
      className="home-reel-video"
    >

      <button
        id="home-reel-video-watch-btn"
        aria-label="Watch reel button"
        onClick={showVideo}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) scale(0)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 1,
          background: "rgba(0,0,0,0.8)",
          border: "none",
          borderRadius: "50%",
          cursor: "pointer",
          padding: "20px",
          zIndex: 10,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          fill="white"
          viewBox="0 0 36 36"
        >
          <path d="M7 7.29c0-1.5 1.59-2.466 2.92-1.776l20.656 10.71c1.439.747 1.439 2.805 0 3.552L9.92 30.486C8.589 31.176 7 30.21 7 28.71V7.29Z" />
        </svg>
      </button>
      <div
        className="buttonMove"
        ref={buttonRef}
        onClick={hideVideo}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "150px",
          height: "150px",
          backgroundColor: "white",
          color: "black",
          transform: "scale(0)",
          fontSize: 50,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          border: "2px solid #ccc",
        }}
      >
        ✕
      </div>
      <div
        className="videoPlay"
        style={{
          pointerEvents: "none",
          opacity: "0",
          position: "fixed",
          top: "0",
          left: "0",
          zIndex: "999",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100vh",
          backgroundColor: "rgba(0,0,0,0.9)",
        }}
        onMouseEnter={async () => {
          if (!isClient) return;

          try {
            const gsapModule = await import("gsap");

            if (buttonRef.current) {
              gsapModule.default.to(buttonRef.current, {
                scale: 0,
                duration: 0.3,
                ease: "power2.out",
                onComplete: () => {
                  if (buttonRef.current) {
                    buttonRef.current.style.pointerEvents = "none";
                  }
                },
              });

              setTimeout(() => {
                gsapModule.default.to(buttonRef.current, {
                  scale: 1,
                  duration: 0.3,
                  ease: "power2.out",
                  onStart: () => {
                    if (buttonRef.current) {
                      buttonRef.current.style.pointerEvents = "all";
                    }
                  },
                });
              }, 1000);
            }
          } catch (error) {
            console.error("Video hover error:", error);
          }
        }}
      >
        {isClient && (
          <ReactPlayer
            style={{
              borderRadius: "25px",
              maxWidth: "90%",
              maxHeight: "90%",
            }}
            src="/video/place-holder.mp4"
            playing={videoVisible}
            loop
            muted
            controls
            width="100%"
            height="100%"
          />
        )}
      </div>
      {isMounted && <ThreeScene play={playVideo} />}
    </div>
  );
}
