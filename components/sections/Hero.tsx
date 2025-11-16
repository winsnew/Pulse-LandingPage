"use client";

import { motion, useScroll, useTransform, Variants, easeOut } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useNavbar } from "@/hooks/nav-provider";
import { ArrowUpRight } from "lucide-react";
import Wave from "../customs/WaveParticle";

const containerVariant: Variants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 1, ease: easeOut },
    },
};

const fadeUpVariant = (delay = 0): Variants => ({
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.8, ease: easeOut },
    },
});

const imageVariant: Variants = {
    hidden: { opacity: 0, y: 80, scale: 0.95, rotateX: 15 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: { duration: 1.2, ease: easeOut },
    },
};

const Hero = () => {
    const parallaxRef = useRef(null);
    const { isNavbarVisible } = useNavbar()
    const { scrollYProgress } = useScroll({
        target: parallaxRef,
        offset: ["start end", "end start"],
    });
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setHasMounted(true), 300);
        return () => clearTimeout(timeout);
    }, []);

    const yImage = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

    return (
        <>

            <motion.section
                id="hero"
                initial={{ opacity: 0, y: 0 }}
                animate={{
                    opacity: 1,
                    y: isNavbarVisible ? 40 : 0,
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`transition-all duration-700 ${isNavbarVisible ? "pt-[7rem] md:pt-[10.5rem]" : "pt-[5rem]"
                    } -mt-[4.25rem]`}
            >

                <div className="container relative" ref={parallaxRef}>
                    <Wave />
                    <motion.div
                        className="relative z-10 max-w-full mx-auto text-center mb-20 md:mb-28 lg:mb-32"
                        variants={containerVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >

                        <motion.h1
                            className="text-3xl text-center mb-6 font-medium text-gray-300 dark:text-gray-50 sm:text-6xl"
                            variants={fadeUpVariant(0.2)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            Trade with the Market's{" "}
                            <span className="animate-text-gradient inline-flex bg-gradient-to-r from-neutral-600 via-slate-500 to-neutral-300 bg-[200%_auto] bg-clip-text leading-tight text-transparent dark:from-neutral-100 dark:via-slate-400 dark:to-neutral-400">
                                Pulse - Powered by AI Intelligence
                            </span>

                        </motion.h1>

                        <motion.p
                            className="body-1 max-w-2xl mx-auto mb-6 text-n-2 md:mb-8 text-sm text-gray-600 dark:text-gray-200"
                            variants={fadeUpVariant(0.4)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            Cut through market noise, uncover high-value opportunities, and elevate your strategy with cutting-edge AI analytics. Join thousands of traders who trust Pulse to make smarter, faster, and more informed decisions — anytime, anywhere.
                        </motion.p>

                        <motion.div
                            className="flex flex-col items-center gap-4 justify-center"
                            variants={fadeUpVariant(0.6)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <div className="flex sm:flex-row gap-4 justify-center items-center">
                                <motion.a
                                    href="/login"
                                    className="bg-white/100 rounded-full group relative gap-2 px-4 py-2.5 text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] hover:ring-2 hover:ring-white/20 hover:ring-offset-1 flex flex-row justify-evenly"
                                    aria-label="Start for Free"
                                    onHoverStart={() => setIsHovered(true)}
                                    onHoverEnd={() => setIsHovered(false)}
                                >
                                    Start for Free

                                    <motion.div
                                        className="relative z-10 flex items-center justify-center"
                                        initial={{ x: 0, y: 0 }}
                                        animate={
                                            isHovered
                                                ? {
                                                    x: 12,
                                                    y: -12,
                                                    opacity: 0,
                                                    transition: { duration: 0.4, ease: "linear" }
                                                }
                                                : {
                                                    x: [12, 0],
                                                    y: [-12, 0],
                                                    opacity: [0, 1],
                                                    transition: {
                                                        duration: 0.4,
                                                        ease: "linear"
                                                    }
                                                }
                                        }
                                    >
                                        <ArrowUpRight className="w-5 h-5" />
                                    </motion.div>
                                </motion.a>
                            </div>

                            <motion.span
                                className="text-sm text-gray-300 mt-2 text-center block"
                                variants={fadeUpVariant(0.8)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                ✅ 14-day free trial · No credit card required · Cancel anytime
                            </motion.span>
                        </motion.div>
                    </motion.div>

                    <div className="relative max-w-[23rem] mx-auto md:max-w-1xl lg:max-w-2xl xl:max-w-3xl xl:mb-5">
                        <motion.div
                            className="relative z-10 p-0.5 rounded-2xl bg-transparent will-change-transform"
                            initial={{ opacity: 0, y: 80, scale: 0.95, rotateX: 15 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                            transition={{ duration: 1.2, ease: easeOut }}
                            style={{ y: hasMounted ? yImage : 0, scale: hasMounted ? scaleImage : 1 }}
                            viewport={{ once: true, amount: 0.3 }} 
                        >
                            <motion.div
                                className="relative bg-transparent rounded-[1rem] shadow-2xl shadow-slate-200/50 overflow-hidden"
                                initial={{ filter: "blur(12px)", scale: 0.96 }}
                                whileInView={{ filter: "blur(0px)", scale: 1 }}
                                transition={{ duration: 1, ease: easeOut }}
                            >
                                {/* <div className="h-[0rem] bg-transparent rounded-t-[0rem]" /> */}
                                
                                <motion.div
                                    className="rounded-b-[0.9rem] overflow-hidden"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.3 }} 
                                    variants={fadeUpVariant(0.4)}
                                >
                                    <div className="w-full h-auto flex items-center justify-center bg-transparent">
                                        <Image
                                            src="/assets/dashboard-replace.png"
                                            className="w-full h-auto object-contain max-w-full"
                                            width={1000}
                                            height={688}
                                            alt="Pulse AI Dashboard - Influencers Intel & AI Scores"
                                            priority
                                            quality={85}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1400px"
                                            onLoad={() => setImageLoaded(true)}
                                            
                                        />
                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>
        </>
    );
};

export default Hero;