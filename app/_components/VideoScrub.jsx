import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger, useGSAP);

const VideoScrub = () => {
  const videoScrubRef = useRef(null);

  // useGSAP(
  //   (_, contextSafe) => {
  //     if (!videoScrubRef.current) return;

  //     gsap.to("#videoContainer", {
  //       scrollTrigger: {
  //         trigger: "#videoContainer",
  //         start: "center center",
  //         scrub: true,
  //         snap: {
  //           snapTo: [0, 1],
  //           duration: 5,
  //           delay: 0.2,
  //           ease: "none",
  //         },
  //       },
  //       height: "100vh",
  //       width: "100%",
  //       borderRadius: 0,
  //       ease: "none",
  //       overwrite: true,
  //     });

  //     function videoScrub(video, vars) {
  //       video = gsap.utils.toArray(video)[0];
  //       let once = (el, event, fn) => {
  //           let onceFn = function () {
  //             el.removeEventListener(event, onceFn);
  //             fn.apply(this, arguments);
  //           };
  //           el.addEventListener(event, onceFn);
  //           return onceFn;
  //         },
  //         prepFunc = () => {
  //           video.play();
  //           video.pause();
  //         },
  //         prep = () => once(document.documentElement, "touchstart", prepFunc),
  //         src = video.currentSrc || video.src,
  //         tween = gsap.fromTo(
  //           video,
  //           { currentTime: 0 },
  //           {
  //             paused: true,
  //             immediateRender: false,
  //             currentTime: video.duration || 1,
  //             ease: "none",
  //             ...vars,
  //           },
  //         ),
  //         resetTime = () =>
  //           (tween.vars.currentTime = video.duration || 1) &&
  //           tween.invalidate();
  //       prep();
  //       video.readyState
  //         ? resetTime()
  //         : once(video, "loadedmetadata", resetTime);
  //       return tween;
  //     }

  //     videoScrub("video", {
  //       scrollTrigger: {
  //         trigger: "#videoWrapper",
  //         start: "center center",
  //         scrub: true,
  //         pin: true,
  //         snap: {
  //           snapTo: [0, 1],
  //           duration: 5,
  //           delay: 0.2,
  //           ease: "none",
  //         },
  //       },
  //     });
  //   },
  //   { scope: videoScrubRef },
  // );

  useGSAP(
    () => {
      if (!videoScrubRef.current) return;

      let masterTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#videoWrapper",
          start: "center center",
          scrub: true,
          pin: true,
          snap: {
            snapTo: [0, 1],
            duration: 5,
            delay: 0.5,
            ease: "none",
          },
        },
      });

      let introTL = gsap.timeline();
      introTL.to("video", {
        ease: "none",
        keyframes: {
          "60%": {
            height: "100vh",
            width: "100%",
            borderRadius: 0,
          },
        },
      });

      function videoScrub(video, vars = {}) {
        video = gsap.utils.toArray(video)[0];

        let once = (el, event, fn) => {
            let onceFn = function () {
              el.removeEventListener(event, onceFn);
              fn.apply(this, arguments);
            };
            el.addEventListener(event, onceFn);
            return onceFn;
          },
          prepFunc = () => {
            video.play();
            video.pause();
          },
          prep = () => once(document.documentElement, "touchstart", prepFunc),
          src = video.currentSrc || video.src,
          // Create timeline - remove paused: true and scrollTrigger
          tl = gsap.timeline(),
          resetTime = () => {
            // Update the timeline's target duration
            tl.clear();
            tl.fromTo(
              video,
              { currentTime: 0 },
              {
                currentTime: video.duration || 1,
                ease: "none",
                immediateRender: false,
              },
            );
          };

        prep();
        video.readyState
          ? resetTime()
          : once(video, "loadedmetadata", resetTime);

        return tl;
      }
      let videoScrubTL = videoScrub("video");

      masterTimeline.add(introTL);
      masterTimeline.add(videoScrubTL);
    },
    { scope: videoScrubRef },
  );
  return (
    <div
      ref={videoScrubRef}
      className="relative min-h-screen w-full overflow-hidden"
    >
      <div
        id="videoWrapper"
        className="flex h-screen w-full items-center justify-center overflow-hidden"
      >
        <video
          src="/place-holder.mp4"
          muted
          className="h-[600px] w-[90%] rounded-3xl object-cover"
        />
      </div>
    </div>
  );
};

export default VideoScrub;
