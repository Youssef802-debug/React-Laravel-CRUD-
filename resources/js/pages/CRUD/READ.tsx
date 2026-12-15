import { Head, router } from '@inertiajs/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { edit } from '@/actions/App/Http/Controllers/CRUDController';

type Person = {
    id: number;
    name: string;
    age: number;
    address?: string;
    adress?: string;
    email: string;
};

function ParticleBackdrop() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');

        if (!canvas || !context) {
            return;
        }

        const particles = Array.from({ length: 46 }, () => ({
            x: Math.random(),
            y: Math.random(),
            radius: Math.random() * 1.5 + 0.5,
            phase: Math.random() * Math.PI * 2,
            opacity: Math.random() * 0.32 + 0.12,
        }));
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        let canvasWidth = 0;
        let canvasHeight = 0;
        let animationFrame = 0;

        const resizeCanvas = () => {
            const bounds = canvas.getBoundingClientRect();
            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

            canvasWidth = bounds.width;
            canvasHeight = bounds.height;
            canvas.width = Math.round(canvasWidth * pixelRatio);
            canvas.height = Math.round(canvasHeight * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            render(0);
        };

        const render = (time: number) => {
            context.clearRect(0, 0, canvasWidth, canvasHeight);
            context.fillStyle = 'rgb(110 231 183)';

            particles.forEach((particle) => {
                const x =
                    particle.x * canvasWidth +
                    Math.sin(time * 0.00025 + particle.phase) * 9;
                const y =
                    particle.y * canvasHeight +
                    Math.cos(time * 0.0002 + particle.phase) * 7;

                context.globalAlpha = particle.opacity;
                context.beginPath();
                context.arc(x, y, particle.radius, 0, Math.PI * 2);
                context.fill();
            });

            context.globalAlpha = 1;
        };

        const animate = (time: number) => {
            render(time);
            animationFrame = window.requestAnimationFrame(animate);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        if (!reducedMotion) {
            animationFrame = window.requestAnimationFrame(animate);
        }

        return () => {
            window.cancelAnimationFrame(animationFrame);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full opacity-80"
        />
    );
}

export default function Read({ data }: { data: Person[] }) {
    const pageRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const page = pageRef.current;

        if (
            !page ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const hero = page.querySelector<HTMLElement>('[data-gsap-hero]');
        const rows = page.querySelectorAll<HTMLElement>('[data-gsap-row]');
        const context = gsap.context(() => {
            if (hero) {
                gsap.fromTo(
                    hero,
                    { autoAlpha: 0, y: 20 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.7,
                        ease: 'power2.out',
                    },
                );
            }

            rows.forEach((row) => {
                gsap.fromTo(
                    row,
                    { autoAlpha: 0, y: 14 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.45,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: row,
                            start: 'top 92%',
                            once: true,
                        },
                    },
                );
            });
        }, page);

        return () => context.revert();
    }, [data.length]);

    return (
        <>
            <Head title="People directory" />

            <main
                ref={pageRef}
                className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8"
            >
                <header
                    data-gsap-hero
                    className="relative isolate overflow-hidden rounded-3xl bg-zinc-950 px-6 py-8 text-white shadow-xl shadow-emerald-950/10 sm:px-10 sm:py-10"
                >
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.22),transparent_55%),linear-gradient(135deg,#09090b,#111827)]"
                    />
                    <ParticleBackdrop />

                    <div className="relative z-10 flex min-h-40 flex-col justify-between gap-8 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium tracking-wide text-emerald-200">
                                <span className="size-1.5 rounded-full bg-emerald-300" />
                                PEOPLE DIRECTORY
                            </p>
                            <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                                Everyone, in one place.
                            </h1>
                            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-300 sm:text-base">
                                A simple overview of the people in your
                                directory.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap gap-3">
                            <div className="flex min-h-16 min-w-40 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
                                <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-200">
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className="size-5"
                                    >
                                        <path
                                            d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M14 3.13a4 4 0 0 1 0 7.75M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.7"
                                        />
                                    </svg>
                                </span>
                                <div>
                                    <p className="text-xs text-zinc-400">
                                        Total profiles
                                    </p>
                                    <p className="text-lg font-semibold">
                                        {data.length}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="inline-flex min-h-16 min-w-40 items-center justify-center gap-2 rounded-2xl bg-emerald-300 px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-200 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none"
                                 onClick={() => router.get(`/Create`)}
                            >
                                <Plus aria-hidden="true" className="size-4" />
                                Add user
                            </button>
                        </div>
                    </div>
                </header>

                <section
                    aria-labelledby="directory-title"
                    className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm"
                >
                    <div className="flex flex-col gap-1 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <div>
                            <h2
                                id="directory-title"
                                className="text-base font-semibold"
                            >
                                Directory
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Contact details for your people.
                            </p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {data.length} records
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left text-sm">
                            <thead className="bg-muted/50 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                <tr>
                                    <th
                                        scope="col"
                                        className="px-5 py-3.5 sm:px-6"
                                    >
                                        ID
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3.5 sm:px-6"
                                    >
                                        Name
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3.5 sm:px-6"
                                    >
                                        Age
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3.5 sm:px-6"
                                    >
                                        Address
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3.5 sm:px-6"
                                    >
                                        Email
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3.5 text-right sm:px-6"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-12 text-center text-sm text-muted-foreground"
                                        >
                                            No people to display yet.
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((person) => (
                                        <tr
                                            key={person.id}
                                            data-gsap-row
                                            className="transition-colors hover:bg-muted/40"
                                        >
                                            <td className="px-5 py-4 font-medium whitespace-nowrap text-muted-foreground sm:px-6">
                                                {String(person.id).padStart(
                                                    3,
                                                    '0',
                                                )}
                                            </td>
                                            <td className="px-5 py-4 font-medium whitespace-nowrap sm:px-6">
                                                {person.name}
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap text-muted-foreground sm:px-6">
                                                {person.age}
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap text-muted-foreground sm:px-6">
                                                {person.address ??
                                                    person.adress ??
                                                    ''}
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap text-muted-foreground sm:px-6">
                                                {person.email}
                                            </td>
                                            <td className="px-5 py-4 sm:px-6">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => router.get(edit.url(person.id))}
                                                        className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:hover:text-emerald-300"
                                                    >
                                                        <Pencil
                                                            aria-hidden="true"
                                                            className="size-4"
                                                        />
                                                    </button>
                                                    <button
                                                        type="button"
                                                       
                                                        onClick={() => router.delete(`/delete/${person.id}`)}
                                                        className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                                    >
                                                        <Trash2
                                                            aria-hidden="true"
                                                            className="size-4"
                                                        />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </>
    );
}
