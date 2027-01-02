"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneState, setActiveSection } from "@/lib/sceneState";

gsap.registerPlugin(ScrollTrigger);

const OVERVIEW_POSE = {
  modelX: 0,
  modelY: -0.78,
  modelRotY: -0.45,
  modelScale: 0.88,
  camX: 5.8,
  camY: 4.1,
  camZ: 9.2,
  targetX: 0,
  targetY: 1.25,
  explode: 0,
  roofLift: 0,
  frontFade: 0,
  deliveryProgress: 0,
  nightMode: 0,
};

const INTERIOR_POSE = {
  modelX: 1.55,
  modelY: -0.1,
  modelRotY: -0.06,
  modelScale: 0.96,
  camX: 0.35,
  camY: 2.2,
  camZ: 6.9,
  targetX: -1.15,
  targetY: 0.9,
  explode: 0,
  roofLift: 0,
  frontFade: 0.85,
  deliveryProgress: 0,
  nightMode: 0,
};

const CONSTRUCTION_POSE = {
  modelX: -1.75,
  modelY: -0.3,
  modelRotY: -0.5,
  modelScale: 0.72,
  camX: -3.2,
  camY: 5.1,
  camZ: 10.8,
  targetX: 1.95,
  targetY: 1.15,
  explode: 0.85,
  roofLift: 0.92,
  frontFade: 0,
  deliveryProgress: 0,
  nightMode: 0,
};

const DELIVERY_POSE = {
  modelX: 1.15,
  modelY: -0.15,
  modelRotY: -0.2,
  modelScale: 0.76,
  camX: 0.2,
  camY: 11.4,
  camZ: 4.3,
  targetX: -1.05,
  targetY: 0.0,
  explode: 0,
  roofLift: 0,
  frontFade: 0,
  deliveryProgress: 1,
  nightMode: 0,
};

const PROJECTS_POSE = {
  modelX: 1.45,
  modelY: -0.25,
  modelRotY: -0.42,
  modelScale: 0.88,
  camX: 5.4,
  camY: 3.1,
  camZ: 9.8,
  targetX: -1.1,
  targetY: 0.85,
  explode: 0,
  roofLift: 0,
  frontFade: 0.15,
  deliveryProgress: 0,
  nightMode: 1,
};

export function ScrollChoreography() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      // Overview active tracking
      ScrollTrigger.create({
        trigger: "#overview",
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveSection("overview"),
        onEnterBack: () => setActiveSection("overview"),
      });

      // Deterministic symmetric scrub: Overview -> Interior
      if (document.querySelector("#interior")) {
        gsap.fromTo(sceneState, OVERVIEW_POSE, {
          ...INTERIOR_POSE,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#interior",
            start: "top 90%",
            end: "center center",
            scrub: 0.75,
            onEnter: () => setActiveSection("interior"),
            onEnterBack: () => setActiveSection("interior"),
          },
        });
      }

      // Deterministic symmetric scrub: Interior -> Construction (Construction pose unchanged)
      if (document.querySelector("#construction")) {
        gsap.fromTo(sceneState, INTERIOR_POSE, {
          ...CONSTRUCTION_POSE,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#construction",
            start: "top 90%",
            end: "center center",
            scrub: 0.75,
            onEnter: () => setActiveSection("construction"),
            onEnterBack: () => setActiveSection("construction"),
          },
        });
      }

      // Deterministic symmetric scrub: Construction -> Delivery (top-down camera + curved route truck)
      if (document.querySelector("#delivery")) {
        gsap.fromTo(sceneState, CONSTRUCTION_POSE, {
          ...DELIVERY_POSE,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#delivery",
            start: "top 90%",
            end: "bottom 85%",
            scrub: 0.75,
            onEnter: () => setActiveSection("delivery"),
            onEnterBack: () => setActiveSection("delivery"),
          },
        });
      }

      // Deterministic symmetric scrub: Delivery -> Projects (day-to-night fade + lit windows)
      if (document.querySelector("#projects")) {
        gsap.fromTo(sceneState, DELIVERY_POSE, {
          ...PROJECTS_POSE,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#projects",
            start: "top 90%",
            end: "center center",
            scrub: 0.75,
            onEnter: () => setActiveSection("projects"),
            onEnterBack: () => setActiveSection("projects"),
          },
        });

        const nightBg = document.querySelector("#night-backdrop");
        if (nightBg) {
          gsap.fromTo(
            nightBg,
            { opacity: 0 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#projects",
                start: "top 92%",
                end: "center 65%",
                scrub: 0.6,
              },
            }
          );
        }
      }

      // Keep navbar dark on #enquiry
      if (document.querySelector("#enquiry")) {
        ScrollTrigger.create({
          trigger: "#enquiry",
          start: "top 60%",
          end: "bottom bottom",
          onEnter: () => setActiveSection("enquiry"),
          onEnterBack: () => setActiveSection("enquiry"),
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
