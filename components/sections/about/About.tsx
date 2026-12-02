'use client'

import { useEffect, useRef } from 'react'

// FROZEN: ID Lace Section
// Its source is preserved in Lanyard.tsx. Assets: public/assets/models/card.glb
// and public/assets/models/lanyard.png. To organize them later, move both into
// public/assets/_frozen_id_lace/ and update the paths in Lanyard.tsx before restoring it.

const milestones: {
    type: string
    title: string
    location: string
    detail: string
    dates: string
    note?: string
    highlights?: string[]
}[] = [
    {
        type: 'Education',
        title: 'Mapúa Malayan Colleges Laguna',
        location: 'Cabuyao, Laguna, Philippines',
        detail: 'Bachelor of Science in Information Technology (Major in Software Development)',
        dates: 'December 2024 – Present',
        note: 'Expected Graduation: August 2028'
    },
    {
        type: 'Education',
        title: 'Aklan Catholic College',
        location: 'Kalibo, Aklan, Philippines',
        detail: 'Bachelor of Science in Information Technology',
        dates: 'August 2023 – November 2024',
        note: '1st Term, A.Y. 2024–2025',
        highlights: [
            'Highest GPA: 1.21',
            'President, FICT ACC Department (A.Y. 2024–2025)',
            'Merit Awardee — President, NSTP-CWTS (2023)'
        ]
    },
    {
        type: 'Creative & Design Experience',
        title: 'Multimedia & Graphic Designer',
        location: 'Aklan Catholic College',
        detail: 'Created official tarpaulin layouts commissioned by the Office of the Rector President, designed custom digital caricatures and creative composites for institutional clergy programs, produced departmental publication materials (pubmats) for the ICT Department, and designed the official Departmental Student Government logo.',
        dates: 'May 2024 – November 2024'
    }
]

const languages = [
    { name: 'Akeanon / Aklanon', proficiency: 'Mother Tongue' },
    { name: 'Filipino', proficiency: 'Full Professional Proficiency (Fluent in Written & Spoken)' },
    { name: 'English', proficiency: 'B2 Level · Strong in written communication; proficient in reading and verbal interactions' },
    { name: 'Korean', proficiency: 'Reading & Writing with Basic Conversational Skills' }
]

const SlotMachineNumber = ({ value }: { value: string }) => {
    const numberRef = useRef<HTMLHeadingElement>(null)

    useEffect(() => {
        if (!numberRef.current) return

        const element = numberRef.current
        const finalValue = parseInt(value)
        let currentValue = 0
        const duration = 2000
        const steps = 30
        const increment = finalValue / steps
        let elapsed = 0

        const animate = () => {
            elapsed += 66
            const progress = Math.min(elapsed / duration, 1)

            if (progress < 1) {
                currentValue = Math.floor(increment * (elapsed / 66))
                element.textContent = currentValue.toString()
                element.style.transform = `translateY(${progress * 20}px)`
                element.style.opacity = (1 - progress * 0.2).toString()
                requestAnimationFrame(animate)
            } else {
                currentValue = finalValue
                element.textContent = value
                element.style.transform = 'translateY(0)'
                element.style.opacity = '1'
            }
        }

        // Start animation when in view
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    animate()
                    observer.unobserve(element)
                }
            },
            { threshold: 0.5 }
        )

        observer.observe(element)
        return () => observer.disconnect()
    }, [value])

    return (
        <h3
            ref={numberRef}
            className="text-3xl lg:text-4xl font-bold text-orange-400 transition-all"
            style={{ fontFamily: "'Outfit', sans-serif" }}
        >
            {value}
        </h3>
    )
}

export function About() {
    const timelineRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const timeline = timelineRef.current
        if (!timeline) return

        const fill = timeline.querySelector<HTMLElement>('[data-timeline-fill]')
        const indicator = timeline.querySelector<HTMLElement>('[data-timeline-indicator]')
        const nodes = Array.from(timeline.querySelectorAll<HTMLElement>('[data-milestone-node]'))
        if (!fill || !indicator) return

        let frame = 0
        const updateProgress = () => {
            frame = 0
            const rect = timeline.getBoundingClientRect()
            const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.62 - rect.top) / rect.height))
            const percentage = `${progress * 100}%`
            fill.style.height = percentage
            indicator.style.top = percentage

            const activationLine = window.innerHeight * 0.62
            nodes.forEach((node) => {
                const active = node.getBoundingClientRect().top <= activationLine
                node.style.backgroundColor = active ? '#ff6b00' : 'rgb(17 24 39)'
                node.style.borderColor = active ? '#ff6b00' : 'rgba(251, 146, 60, 0.5)'
                node.style.boxShadow = active ? '0 0 16px rgba(255, 107, 0, 0.55)' : 'none'
            })
        }
        const scheduleUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updateProgress)
        }

        scheduleUpdate()
        window.addEventListener('scroll', scheduleUpdate, { passive: true })
        window.addEventListener('resize', scheduleUpdate)
        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', scheduleUpdate)
            window.removeEventListener('resize', scheduleUpdate)
        }
    }, [])

    const aboutStrings = {
        title: 'About Me',
        subtitle: 'Software Development student creating thoughtful, human-centered digital experiences.',
        description1: 'I’m a fourth-year BSIT Software Development student at Mapúa Malayan College of Laguna (MMCL), building academic, creative, and personal projects. I’m interested in using technology to solve practical problems and make digital experiences more approachable.',
        description2: 'My work brings together user-centered UI/UX design, visual creation, and foundational web development. I also use AI-assisted workflows to explore ideas, solve problems, and bring projects from concept to completion.',
        projects: 'Projects Shown',
        tools: 'Tools & Platforms',
        certifications: 'Certifications'
    }
    return (
        <section id="about" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
            <div className="w-full max-w-6xl">
                {/* Main Container with Border */}
                <div className="bg-gray-900/40 border-2 border-orange-400 rounded-3xl p-6 lg:p-8">
                    <div className="mx-auto flex max-w-4xl flex-col gap-6">
                        {/* FROZEN: ID Lace Section — restore the Lanyard.tsx import and component here.
                            Assets: card.glb and lanyard.png in public/assets/models/.
                            Keep them in public/assets/_frozen_id_lace/ until the lace is restored. */}
                        {/*
                        <div className="flex justify-center self-start">
                            <div className="h-[400px] w-full max-w-[360px] sm:h-[440px] lg:h-[480px]">
                                <Lanyard position={[2, 0, 18]} fov={18} />
                            </div>
                        </div>
                        */}

                        <div className="flex flex-col gap-6">
                            {/* Heading */}
                            <div>
                                <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                                    {aboutStrings.title.split(' ').slice(0, 1).join(' ')}<span className="text-orange-400"> {aboutStrings.title.split(' ').slice(1).join(' ')}</span>
                                </h2>
                            </div>

                            {/* Subtitle with Border */}
                            <div className="border-l-4 border-orange-400 pl-4">
                                <p className="text-gray-300 text-lg italic" style={{ fontFamily: "'Outfit', sans-serif" }}>
                                    {aboutStrings.subtitle}
                                </p>
                            </div>

                            {/* Description Paragraphs */}
                            <div className="space-y-4 text-gray-300 leading-relaxed">
                                <p style={{ fontFamily: "'Outfit', sans-serif" }}>
                                    {aboutStrings.description1}
                                </p>
                                <p style={{ fontFamily: "'Outfit', sans-serif" }}>
                                    {aboutStrings.description2}
                                </p>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-3 pt-4 sm:gap-6">
                                <div className="text-center">
                                    <SlotMachineNumber value="6" />
                                    <p className="text-gray-400 text-sm uppercase tracking-wide" style={{ fontFamily: "'Outfit', sans-serif" }}>{aboutStrings.projects}</p>
                                </div>
                                <div className="text-center">
                                    <SlotMachineNumber value="27" />
                                    <p className="text-gray-400 text-sm uppercase tracking-wide" style={{ fontFamily: "'Outfit', sans-serif" }}>{aboutStrings.tools}</p>
                                </div>
                                <div className="text-center">
                                    <SlotMachineNumber value="6" />
                                    <p className="text-gray-400 text-sm uppercase tracking-wide" style={{ fontFamily: "'Outfit', sans-serif" }}>{aboutStrings.certifications}</p>
                                </div>
                            </div>

                            <div className="pt-5">
                                <div className="mb-5">
                                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">Education &amp; Experience</p>
                                    <h3 className="mt-1 text-2xl font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>My Roadmap</h3>
                                </div>
                                <div ref={timelineRef} className="relative">
                                    <div className="absolute bottom-1 left-[7px] top-1 w-px bg-white/10" aria-hidden="true" />
                                    <div data-timeline-fill className="absolute left-[6px] top-1 w-[3px] rounded-full bg-orange-400 shadow-[0_0_10px_rgba(255,107,0,0.65)] transition-[height] duration-100" aria-hidden="true" />
                                    <div data-timeline-indicator className="absolute left-[1px] top-0 z-10 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-orange-200 bg-orange-400 shadow-[0_0_16px_rgba(255,107,0,0.9)] transition-[top] duration-100" aria-hidden="true" />
                                    <div className="space-y-5 pl-8">
                                        {milestones.map((milestone) => (
                                            <article key={milestone.title} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-orange-400/30 sm:p-5">
                                                <span
                                                    data-milestone-node
                                                    className="absolute -left-[32px] top-5 h-4 w-4 rounded-full border-2 bg-gray-900 transition-[background-color,border-color,box-shadow] duration-300"
                                                    aria-hidden="true"
                                                />
                                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-300">{milestone.type}</p>
                                                <h4 className="mt-1 text-lg font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>{milestone.title}</h4>
                                                <p className="mt-1 text-sm text-gray-400">{milestone.location}</p>
                                                <p className="mt-3 text-sm leading-relaxed text-gray-300">{milestone.detail}</p>
                                                <p className="mt-3 text-sm font-medium text-orange-200">{milestone.dates}</p>
                                                {milestone.note && <p className="mt-1 text-sm text-gray-400">{milestone.note}</p>}
                                                {milestone.highlights && (
                                                    <ul className="mt-3 flex flex-wrap gap-2">
                                                        {milestone.highlights.map((highlight) => (
                                                            <li key={highlight} className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-xs text-orange-100">{highlight}</li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </article>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2">
                                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">Languages</p>
                                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {languages.map((language) => (
                                        <li key={language.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-orange-400/30">
                                            <p className="font-semibold text-white">{language.name}</p>
                                            <p className="mt-1 text-sm leading-relaxed text-gray-400">{language.proficiency}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
