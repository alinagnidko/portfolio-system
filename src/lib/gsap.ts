"use client";

// Єдине місце, де підключаються GSAP і його плагіни.
// Компоненти з анімаціями беруть усе звідси, а не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
