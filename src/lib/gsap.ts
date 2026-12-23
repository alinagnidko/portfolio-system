"use client";

// Єдине місце, де підключаються GSAP і його плагіни.
// Компоненти з анімаціями беруть усе звідси, а не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { RoughEase } from "gsap/EasePack";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, RoughEase, MotionPathPlugin, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
