"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
    ArrowUpRight,
    CalendarDays,
    ChartNoAxesCombined,
    ChevronLeft,
    ChevronRight,
    FileSpreadsheet,
    Image as ImageIcon,
    Play,
    Target,
    WifiOff,
    X,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import "./Projects.css"

type ProjectMark =
    | { label: string; devicon: string }
    | { label: string; icon: LucideIcon }

const developmentFilters = [
    "All",
    "Web Development",
    "Data Analytics & IoT",
    "UI/UX & Interactive",
] as const

type DevelopmentFilter = Exclude<(typeof developmentFilters)[number], "All">

interface Project {
    id: string
    title: string
    category: string
    filterGroup: DevelopmentFilter
    description: string
    image?: string
    imageAlt?: string
    marks: ProjectMark[]
    viewLink?: string
}

const projects: Project[] = [
    {
        id: "roki",
        title: "Rookie",
        category: "Web Development",
        filterGroup: "Web Development",
        description:
            "A personal web development project built to practice front-end fundamentals, layout structuring, and responsive design.",
        image: "/pictures/development-and-analytics/ROKI.png",
        imageAlt: "Rookie student planner and focus dashboard",
        marks: [
            { label: "Offline-ready", icon: WifiOff },
            { label: "Grade tracking", icon: ChartNoAxesCombined },
            { label: "Smart planning", icon: CalendarDays },
            { label: "Focus habits", icon: Target },
        ],
        viewLink: "https://rokistudy.vercel.app",
    },
    {
        id: "air-quality-ncr",
        title: "Air Quality, NCR PH 2025",
        category: "Data Analytics",
        filterGroup: "Data Analytics & IoT",
        description:
            "A collaborative academic report analyzing 2025 air quality trends across the National Capital Region through structured data visualization.",
        image: "/pictures/development-and-analytics/AIR Quality NCR.png",
        imageAlt: "Air Quality NCR dashboard showing PM2.5 trends and regional patterns",
        marks: [{ label: "Tableau", icon: ChartNoAxesCombined }],
    },
    {
        id: "climate-ready-philippines",
        title: "Climate Ready Philippines",
        category: "Visual Design",
        filterGroup: "UI/UX & Interactive",
        description:
            "An academic web design project focused on visual storytelling and climate awareness, conceptualized and designed using Canva.",
        image: "/pictures/development-and-analytics/Climate Ready PH.png",
        imageAlt: "Climate Ready Philippines website homepage",
        marks: [{ label: "Canva", devicon: "devicon-canva-plain" }],
        viewLink: "https://shakiracasusi.my.canva.site/climate-ready-philippines",
    },
    {
        id: "reread",
        title: "Re;Read",
        category: "Web Development",
        filterGroup: "Web Development",
        description:
            "An academic web application project developed to apply core software development concepts in a functional, user-friendly platform.",
        image: "/pictures/development-and-analytics/ReRead.png",
        imageAlt: "Re;Read online bookstore homepage",
        marks: [
            { label: "HTML", devicon: "devicon-html5-plain" },
            { label: "CSS", devicon: "devicon-css3-plain" },
            { label: "JavaScript", devicon: "devicon-javascript-plain" },
            { label: "Bootstrap", devicon: "devicon-bootstrap-plain" },
            { label: "MongoDB", devicon: "devicon-mongodb-plain" },
        ],
        viewLink: "https://reread-1.onrender.com/",
    },
    {
        id: "iot-logistics",
        title: "IoT Logistics Monitoring Dashboard",
        category: "IoT / System Prototype",
        filterGroup: "Data Analytics & IoT",
        description:
            "A collaborative group project featuring a real-time monitoring dashboard designed for smart logistics tracking and IoT data visualization.",
        image: "/pictures/development-and-analytics/IoT Logistics Monitoring Dashboard.png",
        imageAlt: "IoT logistics dashboard showing temperature, humidity, and shock readings",
        marks: [
            { label: "HTML", devicon: "devicon-html5-plain" },
            { label: "Jupyter Notebook", devicon: "devicon-jupyter-plain" },
            { label: "Tableau", icon: ChartNoAxesCombined },
        ],
    },
    {
        id: "motorph-sales",
        title: "MotorPH Sales Dashboard",
        category: "Data Analytics",
        filterGroup: "Data Analytics & IoT",
        description:
            "An individual academic project showcasing sales performance metrics and business insights through an interactive analytics dashboard.",
        image: "/pictures/development-and-analytics/MotorPH Sales Dashboard.png",
        imageAlt: "MotorPH sales dashboard with key metrics and sales trends",
        marks: [{ label: "Google Sheets", icon: FileSpreadsheet }],
        viewLink:
            "https://docs.google.com/spreadsheets/d/e/2PACX-1vSf9pdXIjBNbttqoG829u0XZzaPNQqXeIEwKgjyYjB6lwPS9koRdJUu9Y49x0GrBO3Pr1BWozHYusx7/pubhtml?gid=33346753&single=true",
    },
    {
        id: "the-rapid-growth-of-computers",
        title: "The Rapid Growth of Computers and The Future of I.T Careers",
        category: "Visual Design",
        filterGroup: "UI/UX & Interactive",
        description:
            "An academic visual design commission project exploring the evolution of computing technology and its impact on future I.T. careers.",
        image: "/pictures/development-and-analytics/The Rapid Growth of Computers - Commission.png",
        imageAlt: "The Rapid Growth of Computers and The Future of I.T Careers",
        marks: [{ label: "Canva", devicon: "devicon-canva-plain" }],
        viewLink: "https://lebronpiraman.my.canva.site/",
    },
    {
        id: "artsteps-virtual-exhibit",
        title: "Virtual Museum Exhibit - Philippine Popular Culture (2010)",
        category: "UI/UX & Interactive",
        filterGroup: "UI/UX & Interactive",
        description:
            "An academic virtual museum exhibit project designed to showcase Philippine popular culture in 2010, created using Artsteps.",
        image: "/pictures/development-and-analytics/Artsteps Virtual Exhibit.png",
        imageAlt: "Artsteps virtual exhibition preview",
        marks: [{ label: "Artsteps", icon: ImageIcon }],
        viewLink: "https://www.artsteps.com/view/68f1b03a0029d57d305b2e52",
    },
]

const RIZAL_FILM_INTRO_YOUTUBE_VIDEO_ID = "6zVSs7WBU8k"
const RIZAL_FILM_INTRO_EMBED_URL = RIZAL_FILM_INTRO_YOUTUBE_VIDEO_ID
    ? `https://www.youtube-nocookie.com/embed/${RIZAL_FILM_INTRO_YOUTUBE_VIDEO_ID}?start=0&end=20&rel=0&autoplay=1`
    : undefined
const RIZAL_FILM_FULL_MOVIE_URL = "https://youtu.be/6zVSs7WBU8k"
const EWASTE_REEL_1_VIDEO_URL =
    "https://www.youtube-nocookie.com/embed/AIjGOkxClsg?rel=0&autoplay=1"
const EWASTE_REEL_2_VIDEO_URL =
    "https://www.youtube-nocookie.com/embed/HMPLe8VmLcE?rel=0&autoplay=1"

const creativeFilters = [
    { id: "all", label: "All" },
    { id: "school-posters", label: "School Posters" },
    { id: "banner-designs", label: "Banner Designs" },
    { id: "commissions", label: "Commissions" },
    { id: "logos-branding", label: "Logos & Branding" },
    { id: "reels-videos", label: "Reels & Videos" },
] as const

type CreativeFilter = (typeof creativeFilters)[number]["id"]
type CreativeCategory = Exclude<CreativeFilter, "all">

const creativeCategoryLabels: Record<CreativeCategory, string> = {
    "school-posters": "School Posters",
    "banner-designs": "Banner Designs",
    commissions: "Commissions",
    "logos-branding": "Logos & Branding",
    "reels-videos": "Reels & Videos",
}

interface CreativeWorkBase {
    id: string
    title: string
    category: CreativeCategory
    description: string
    folder: string
    aspectRatio?: number
}

interface CreativeImageWork extends CreativeWorkBase {
    kind: "image"
    image?: string | null
    images?: Array<string | null> | null
}

interface CreativeVideoWork extends CreativeWorkBase {
    kind: "video"
    videoSource?: string | null
    captionsSource?: string | null
    introEndSeconds?: number
    fullMovieLink?: string
}

type CreativeWork = CreativeImageWork | CreativeVideoWork

function getCreativeImages(work: CreativeImageWork): string[] {
    const images = Array.isArray(work.images)
        ? work.images
            .map((image) => (typeof image === "string" ? image.trim() : ""))
            .filter((image): image is string => image.length > 0)
        : []

    if (images.length > 0) return images
    return typeof work.image === "string" && work.image.trim().length > 0
        ? [work.image.trim()]
        : []
}

function getCreativeThumbnail(work: CreativeWork): string | undefined {
    if (work.kind === "video") {
        const videoId = getYouTubeVideoId(getVideoSource(work))
        return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : undefined
    }

    return getCreativeImages(work)[0]
}

function getVideoSource(work: CreativeVideoWork): string | undefined {
    return typeof work.videoSource === "string" && work.videoSource.trim().length > 0
        ? work.videoSource.trim()
        : undefined
}

function getYouTubeVideoId(source: string | undefined): string | undefined {
    if (!source) return undefined

    try {
        const url = new URL(source)
        const hostname = url.hostname.replace(/^www\./, "")
        let videoId: string | null | undefined

        if (hostname === "youtu.be") {
            videoId = url.pathname.split("/")[1]
        } else if (hostname === "youtube.com" || hostname === "youtube-nocookie.com") {
            videoId =
                url.pathname === "/watch"
                    ? url.searchParams.get("v")
                    : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]
        }

        return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : undefined
    } catch (error) {
        if (error instanceof TypeError) return undefined
        throw error
    }
}

function getVideoCaptionsSource(work: CreativeVideoWork): string | undefined {
    return typeof work.captionsSource === "string" && work.captionsSource.trim().length > 0
        ? work.captionsSource.trim()
        : undefined
}

function getCreativeAspectRatio(work: CreativeWork): number {
    return typeof work.aspectRatio === "number" &&
        Number.isFinite(work.aspectRatio) &&
        work.aspectRatio > 0
        ? work.aspectRatio
        : work.kind === "video"
            ? 16 / 9
            : 4 / 3
}

// Replace each `image` value with a path to your artwork when you add it.
// Add artwork under public/pictures/creative-and-multimedia/ and set image to its /pictures/... URL.
const creativeWorks: CreativeWork[] = [
    {
        id: "poster-01",
        title: "Official Announcement Advisory Poster",
        category: "school-posters",
        description: "An official 2024 announcement advisory poster for the school's I.T department.",
        image: "/pictures/creative-and-multimedia/posters/official-announcement-advisory-poster.webp",
        folder: "pictures/creative-and-multimedia/posters/",
        kind: "image",
    },
    {
        id: "poster-02",
        title: "Official Enrollment Announcement Advisory Poster",
        category: "school-posters",
        description: "An official 2024 enrollment announcement advisory poster for the school's I.T department.",
        image: "/pictures/creative-and-multimedia/posters/official-enrollment-announcement-advisory-poster.webp",
        folder: "pictures/creative-and-multimedia/posters/",
        kind: "image",
    },
    {
        id: "poster-03",
        title: "Teachers' Day Poster",
        category: "school-posters",
        description: "An official 2024 Teachers' Day poster dedicated to the school's I.T department instructors.",
        image: "/pictures/creative-and-multimedia/posters/teachers-day-poster.jpg",
        folder: "pictures/creative-and-multimedia/posters/",
        kind: "image",
    },
    {
        id: "poster-04",
        title: "Acquaintance Party Announcement Poster",
        category: "school-posters",
        description: "An official 2024 acquaintance party announcement poster for the school's I.T department.",
        images: [
            "/pictures/creative-and-multimedia/posters/akwe/School Poster 3.jpg",
            "/pictures/creative-and-multimedia/posters/akwe/School Poster 3.5.jpg",
        ],
        folder: "pictures/creative-and-multimedia/posters/akwe/",
        kind: "image",
    },
    {
        id: "banner-01",
        title: "ACC Physical Education Olympics Banner (PELympics 2024)",
        category: "banner-designs",
        description: "An official 2024 event banner for the ACC Physical Education Olympics (PELympics 2024), requested by the school's P.E. instructors.",
        image: "/pictures/creative-and-multimedia/banners/pelympics-banner.webp",
        folder: "pictures/creative-and-multimedia/banners/",
        kind: "image",
    },
    {
        id: "banner-02",
        title: "ACC Welcome Banner",
        category: "banner-designs",
        description: "An official 2024 welcome banner commissioned by the school's Rector President.",
        image: "/pictures/creative-and-multimedia/banners/acc-banner.webp",
        folder: "pictures/creative-and-multimedia/banners/",
        kind: "image",
    },
    {
        id: "commission-01",
        title: "The Showman",
        category: "commissions",
        description: "A 2024 commissioned artwork behind the grand political spectacle of the Philippine presidential election, featuring a caricature of the current president.",
        image: "/pictures/creative-and-multimedia/commissions/The Showman.webp",
        folder: "pictures/creative-and-multimedia/commissions",
        kind: "image",
    },
    {
        id: "commission-02",
        title: "The Trendsetters",
        category: "commissions",
        description: "A commissioned mixed-media digital collage examining the cultural influence, consumer habits, and aspirations of the modern Filipino middle class.",
        image: "/pictures/creative-and-multimedia/commissions/The Trendsetters.webp",
        folder: "pictures/creative-and-multimedia/commissions",
        kind: "image",
    },
    {
        id: "commission-03",
        title: "The Last Page of July",
        category: "commissions",
        description: "Designed as a commisioned personal outlet after a breakup, this piece repurposes a July 2024 calendar to immortalize cherished milestones and the bittersweet reality of holding on after letting go.",
        image: "/pictures/creative-and-multimedia/commissions/The Last Page of July.webp",
        folder: "pictures/creative-and-multimedia/commissions",
        kind: "image",
    },
    {
        id: "rizal-course-film-intro",
        title: "Goodbye To Leonor: A course film on the life and works of Rizal (Intro)",
        category: "reels-videos",
        description: "A short film project created for our Life and Works of Rizal subject.",
        folder: "pictures/creative-and-multimedia/videos/rizal-course-film/",
        kind: "video",
        videoSource: RIZAL_FILM_INTRO_EMBED_URL,
        introEndSeconds: 20,
        fullMovieLink: RIZAL_FILM_FULL_MOVIE_URL,
        aspectRatio: 16 / 9,
    },
    {
        id: "ewaste-awareness-reel-1",
        title: "E-Waste Awareness Reel 1",
        category: "reels-videos",
        description: "A school-based social media reel produced to raise awareness about proper electronic waste management.",
        folder: "pictures/creative-and-multimedia/videos/ewaste-reel-1/",
        kind: "video",
        videoSource: EWASTE_REEL_1_VIDEO_URL,
        aspectRatio: 9 / 16,
    },
    {
        id: "ewaste-awareness-reel-2",
        title: "E-Waste Awareness Reel 2",
        category: "reels-videos",
        description: "A campaign reel created for a school-based page highlighting the environmental impact of e-waste.",
        folder: "pictures/creative-and-multimedia/videos/ewaste-reel-2/",
        kind: "video",
        videoSource: EWASTE_REEL_2_VIDEO_URL,
        aspectRatio: 9 / 16,
    },
    {
        id: "logo-branding-01",
        title: "Cheegs.",
        category: "logos-branding",
        description: "A logo and branding for a group project in marketing.",
        image: "/pictures/creative-and-multimedia/logos-branding/Cheegs Logo.png",
        folder: "pictures/creative-and-multimedia/logos-branding/",
        kind: "image",
    },
    {
        id: "logo-branding-02",
        title: "Hogwatch",
        category: "logos-branding",
        description: "A logo and branding for a school project start-up.",
        image: "/pictures/creative-and-multimedia/logos-branding/Hogwatch Logo.png",
        folder: "pictures/creative-and-multimedia/logos-branding/",
        kind: "image",
    },
    {
        id: "logo-branding-03",
        title: "TuskForce",
        category: "logos-branding",
        description: "A logo and branding for a school project start-up.",
        image: "/pictures/creative-and-multimedia/logos-branding/TuskForce Logo.png",
        folder: "pictures/creative-and-multimedia/logos-branding/",
        kind: "image",
    },
    {
        id: "logo-branding-04",
        title: "Departmental Student Government of Faculty of Information and Communication Technology (DSG-FICT)",
        category: "logos-branding",
        description: "A logo and branding for a school project start-up.",
        image: "/pictures/creative-and-multimedia/logos-branding/DSG Logo.png",
        folder: "pictures/creative-and-multimedia/logos-branding/",
        kind: "image",
    },

]

function CreativeWorkCard({
    work,
    onOpen,
}: {
    work: CreativeWork
    onOpen: (work: CreativeWork, aspectRatio: number) => void
}) {
    const [useFallbackThumbnail, setUseFallbackThumbnail] = useState(false)
    const [thumbnailUnavailable, setThumbnailUnavailable] = useState(false)
    const videoThumbnailId =
        work.kind === "video" ? getYouTubeVideoId(getVideoSource(work)) : undefined
    const thumbnail = thumbnailUnavailable
        ? undefined
        : videoThumbnailId && useFallbackThumbnail
            ? `https://img.youtube.com/vi/${videoThumbnailId}/hqdefault.jpg`
            : getCreativeThumbnail(work)
    const modalAspectRatio = getCreativeAspectRatio(work)

    return (
        <article className="creative-card" data-category={work.category}>
            <button
                type="button"
                className="creative-card-media creative-card-preview"
                onClick={() => onOpen(work, modalAspectRatio)}
                aria-label={`View ${work.title}, ${creativeCategoryLabels[work.category]}`}
            >
                {thumbnail ? (
                    <Image
                        src={thumbnail}
                        alt={work.title}
                        fill
                        unoptimized={work.kind === "video"}
                        loading="lazy"
                        className="creative-card-image"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        onLoad={(event) => {
                            if (
                                videoThumbnailId &&
                                !useFallbackThumbnail &&
                                event.currentTarget.naturalWidth <= 120
                            ) {
                                setUseFallbackThumbnail(true)
                            }
                        }}
                        onError={() => {
                            if (videoThumbnailId && !useFallbackThumbnail) {
                                setUseFallbackThumbnail(true)
                            } else if (videoThumbnailId) {
                                setThumbnailUnavailable(true)
                            }
                        }}
                    />
                ) : (
                    <span className="creative-placeholder">
                        {work.kind === "video" ? (
                            <Play size={38} aria-hidden="true" />
                        ) : (
                            <ImageIcon size={38} aria-hidden="true" />
                        )}
                        <span>
                            {work.kind === "video" ? "Video preview" : "Artwork preview"}
                        </span>
                        <code>{work.folder}</code>
                    </span>
                )}
            </button>

            <div className="creative-card-content">
                <div className="creative-card-meta">
                    <span className="creative-badge">{creativeCategoryLabels[work.category]}</span>
                </div>
                <h3 className="creative-card-title">{work.title}</h3>
                <p className="creative-card-description">{work.description}</p>
                {work.kind === "video" && (
                    work.fullMovieLink ? (
                        <a
                            href={work.fullMovieLink}
                            target="_blank"
                            rel="noreferrer"
                            className="creative-full-movie-link"
                        >
                            Watch full movie
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    ) : work.introEndSeconds ? (
                        <span className="creative-full-movie-placeholder">
                            Add full movie URL in Projects.tsx
                        </span>
                    ) : null
                )}
            </div>
        </article>
    )
}

function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/75 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-orange-400/30 hover:shadow-orange-950/20">
            <div className="relative aspect-video overflow-hidden bg-[#080611]">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                ) : (
                    <div className="project-image-placeholder">
                        <ImageIcon size={34} aria-hidden="true" />
                        <span>{project.title}</span>
                        <small>Screenshot: public/pictures/development-and-analytics/</small>
                    </div>
                )}
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-medium text-orange-200 backdrop-blur-md">
                    {project.category}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl font-semibold leading-snug text-white">
                    {project.title}
                </h3>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-gray-400">
                    {project.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                    <ul
                        className="flex flex-wrap items-center gap-2"
                        aria-label="Project tools and highlights"
                    >
                        {project.marks.map((mark) => {
                            return (
                                <li key={mark.label}>
                                    <span
                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-gray-300 transition-colors hover:border-orange-400/30 hover:text-orange-200"
                                        title={mark.label}
                                        aria-label={mark.label}
                                        role="img"
                                    >
                                        {"devicon" in mark ? (
                                            <i
                                                className={`${mark.devicon} text-base`}
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <mark.icon size={17} strokeWidth={1.8} aria-hidden="true" />
                                        )}
                                    </span>
                                </li>
                            )
                        })}
                    </ul>

                    {project.viewLink && (
                        <a
                            href={project.viewLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View ${project.title}`}
                            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-orange-300 transition-colors hover:text-orange-200"
                        >
                            View project
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export function Projects() {
    const [activeSection, setActiveSection] = useState<"development" | "creative">("development")
    const [activeDevelopmentFilter, setActiveDevelopmentFilter] =
        useState<(typeof developmentFilters)[number]>("All")
    const [isProjectGridFiltering, setIsProjectGridFiltering] = useState(false)
    const [activeFilter, setActiveFilter] = useState<CreativeFilter>("all")
    const [selectedWork, setSelectedWork] = useState<CreativeWork | null>(null)
    const [selectedImageIndex, setSelectedImageIndex] = useState(0)
    const [selectedModalSize, setSelectedModalSize] = useState({ width: 0, height: 0 })
    const filterTimeout = useRef<number | null>(null)

    useEffect(() => {
        return () => {
            if (filterTimeout.current !== null) window.clearTimeout(filterTimeout.current)
        }
    }, [])

    useEffect(() => {
        if (!selectedWork) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setSelectedWork(null)
        }
        const resizeModal = () => {
            setSelectedModalSize((size) => {
                if (size.width <= 0 || size.height <= 0) return size
                const aspectRatio = size.width / size.height
                const maxWidth = Math.min(window.innerWidth * 0.92, 1100)
                const maxHeight = Math.min(window.innerHeight * 0.84, 850)
                const width = Math.min(maxWidth, maxHeight * aspectRatio)
                return { width, height: width / aspectRatio }
            })
        }
        window.addEventListener("keydown", closeOnEscape)
        window.addEventListener("resize", resizeModal)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", closeOnEscape)
            window.removeEventListener("resize", resizeModal)
        }
    }, [selectedWork])

    const filteredWorks = creativeWorks.filter(
        (work) => activeFilter === "all" || work.category === activeFilter,
    )
    const filteredProjects = projects.filter(
        (project) =>
            activeDevelopmentFilter === "All" || project.filterGroup === activeDevelopmentFilter,
    )
    const handleDevelopmentFilter = (filter: (typeof developmentFilters)[number]) => {
        if (filterTimeout.current !== null) {
            window.clearTimeout(filterTimeout.current)
            filterTimeout.current = null
        }
        if (filter === activeDevelopmentFilter) {
            setIsProjectGridFiltering(false)
            return
        }

        setIsProjectGridFiltering(true)
        filterTimeout.current = window.setTimeout(() => {
            setActiveDevelopmentFilter(filter)
            setIsProjectGridFiltering(false)
            filterTimeout.current = null
        }, 120)
    }
    const openCreativeWork = (work: CreativeWork, aspectRatio: number) => {
        const maxWidth = Math.min(window.innerWidth * 0.92, 1100)
        const maxHeight = Math.min(window.innerHeight * 0.84, 850)
        const width = Math.min(maxWidth, maxHeight * aspectRatio)
        setSelectedImageIndex(0)
        setSelectedModalSize({ width, height: width / aspectRatio })
        setSelectedWork(work)
    }
    const updateSelectedAspectRatio = (width: number, height: number) => {
        if (width <= 0 || height <= 0) return
        const aspectRatio = width / height
        const maxWidth = Math.min(window.innerWidth * 0.92, 1100)
        const maxHeight = Math.min(window.innerHeight * 0.84, 850)
        const modalWidth = Math.min(maxWidth, maxHeight * aspectRatio)
        setSelectedModalSize({ width: modalWidth, height: modalWidth / aspectRatio })
    }

    const selectedImages =
        selectedWork?.kind === "image" ? getCreativeImages(selectedWork) : []
    const selectedImage = selectedImages[selectedImageIndex]
    const selectedVideoSource =
        selectedWork?.kind === "video" ? getVideoSource(selectedWork) : undefined
    const selectedVideoCaptionsSource =
        selectedWork?.kind === "video" ? getVideoCaptionsSource(selectedWork) : undefined
    const selectedVideoIntroEndSeconds =
        selectedWork?.kind === "video" ? selectedWork.introEndSeconds : undefined
    const isYoutubeEmbed =
        selectedVideoSource?.includes("youtube.com/embed/") ||
        selectedVideoSource?.includes("youtube-nocookie.com/embed/")

    return (
        <section
            id="projects"
            className="relative flex min-h-screen items-center justify-center px-4 py-20 sm:px-6 lg:px-8"
        >
            <div className="w-full max-w-6xl">
                <header className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
                        Selected work
                    </p>
                    <h2 className="mb-4 text-4xl font-bold sm:text-5xl">
                        <span className="text-white">Selected</span>{" "}
                        <span className="text-orange-500">Projects</span>
                    </h2>
                    <p className="text-lg text-gray-400">
                        A selection of my development, analytics, and creative work.
                    </p>
                </header>

                <div className="projects-tabs mb-8" role="group" aria-label="Project categories">
                    <button
                        type="button"
                        aria-pressed={activeSection === "development"}
                        onClick={() => setActiveSection("development")}
                        className={`projects-tab${activeSection === "development" ? " is-active" : ""}`}
                    >
                        Development &amp; Analytics
                    </button>
                    <button
                        type="button"
                        aria-pressed={activeSection === "creative"}
                        onClick={() => setActiveSection("creative")}
                        className={`projects-tab${activeSection === "creative" ? " is-active" : ""}`}
                    >
                        Creative &amp; Multimedia
                    </button>
                </div>

                {activeSection === "development" ? (
                    <>
                        <div className="projects-filters mb-7" role="group" aria-label="Filter development projects">
                            {developmentFilters.map((filter) => (
                                <button
                                    key={filter}
                                    type="button"
                                    aria-pressed={activeDevelopmentFilter === filter}
                                    onClick={() => handleDevelopmentFilter(filter)}
                                    className={`projects-filter${activeDevelopmentFilter === filter ? " is-active active" : ""}`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                        <div
                            className={`development-project-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3${isProjectGridFiltering ? " is-filtering" : ""}`}
                            aria-live="polite"
                        >
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div>
                        <div className="projects-filters mb-7" role="group" aria-label="Filter creative work">
                            {creativeFilters.map((filter) => (
                                <button
                                    key={filter.id}
                                    type="button"
                                    data-filter={filter.id}
                                    aria-pressed={activeFilter === filter.id}
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={`projects-filter${activeFilter === filter.id ? " is-active active" : ""}`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>

                        <div className="creative-gallery grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredWorks.map((work) => (
                                <CreativeWorkCard
                                    key={work.id}
                                    work={work}
                                    onOpen={openCreativeWork}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {selectedWork && (
                    <div className="creative-modal">
                        <button
                            type="button"
                            className="creative-modal-backdrop"
                            onClick={() => setSelectedWork(null)}
                            aria-label="Close preview"
                        />
                        <section
                            className="creative-modal-panel"
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedWork.title}
                            style={{
                                width: `${selectedModalSize.width}px`,
                                height: `${selectedModalSize.height}px`,
                            }}
                        >
                            <button
                                type="button"
                                className="creative-modal-close"
                                onClick={() => setSelectedWork(null)}
                                aria-label="Close preview"
                            >
                                <X size={22} />
                            </button>

                            {selectedWork.kind === "video" && selectedVideoSource && isYoutubeEmbed ? (
                                <iframe
                                    className="creative-video-frame"
                                    src={selectedVideoSource}
                                    title={`${selectedWork.title} video preview`}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            ) : selectedWork.kind === "video" && selectedVideoSource ? (
                                <video
                                    className="creative-video-frame"
                                    src={selectedVideoSource}
                                    poster={getCreativeThumbnail(selectedWork)}
                                    controls
                                    autoPlay
                                    onTimeUpdate={(event) => {
                                        if (
                                            selectedVideoIntroEndSeconds &&
                                            event.currentTarget.currentTime >= selectedVideoIntroEndSeconds
                                        ) {
                                            event.currentTarget.pause()
                                            event.currentTarget.currentTime = 0
                                        }
                                    }}
                                    onLoadedMetadata={(event) =>
                                        updateSelectedAspectRatio(
                                            event.currentTarget.videoWidth,
                                            event.currentTarget.videoHeight,
                                        )
                                    }
                                >
                                    {selectedVideoCaptionsSource && (
                                        <track
                                            kind="captions"
                                            src={selectedVideoCaptionsSource}
                                            srcLang="en"
                                            label="English captions"
                                            default
                                        />
                                    )}
                                </video>
                            ) : selectedWork.kind === "image" && selectedImages.length > 0 && selectedImage ? (
                                <>
                                    <Image
                                        src={selectedImage}
                                        alt={selectedWork.title}
                                        fill
                                        sizes="90vw"
                                        className="object-contain"
                                        onLoad={(event) =>
                                            updateSelectedAspectRatio(
                                                event.currentTarget.naturalWidth,
                                                event.currentTarget.naturalHeight,
                                            )
                                        }
                                    />
                                    {selectedImages.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                className="creative-carousel-control is-previous"
                                                aria-label="Previous image"
                                                onClick={() =>
                                                    setSelectedImageIndex(
                                                        (index) => (index - 1 + selectedImages.length) % selectedImages.length,
                                                    )
                                                }
                                            >
                                                <ChevronLeft size={24} aria-hidden="true" />
                                            </button>
                                            <button
                                                type="button"
                                                className="creative-carousel-control is-next"
                                                aria-label="Next image"
                                                onClick={() =>
                                                    setSelectedImageIndex(
                                                        (index) => (index + 1) % selectedImages.length,
                                                    )
                                                }
                                            >
                                                <ChevronRight size={24} aria-hidden="true" />
                                            </button>
                                            <span className="creative-carousel-count">
                                                {selectedImageIndex + 1} / {selectedImages.length}
                                            </span>
                                        </>
                                    )}
                                </>
                            ) : (
                                <div className="creative-modal-placeholder">
                                    {selectedWork.kind === "video" ? (
                                        <Play size={48} aria-hidden="true" />
                                    ) : (
                                        <ImageIcon size={48} aria-hidden="true" />
                                    )}
                                    <h3>{selectedWork.title}</h3>
                                    <p>
                                        {selectedWork.kind === "video"
                                            ? "Set a YouTube embed URL or video source in Projects.tsx."
                                            : "Add artwork to this folder, then set its image path in Projects.tsx."}
                                    </p>
                                    <code>{selectedWork.folder}</code>
                                </div>
                            )}
                        </section>
                    </div>
                )}
            </div>
        </section>
    )
}
