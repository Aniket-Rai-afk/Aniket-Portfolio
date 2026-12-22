import Link from "next/link";
import { blogs } from "@/lib/posts";
import { DrawLine, Reveal, RevealText } from "./motion";

const parse = (d: string) => new Date(d).getTime();

export function Writing() {
    const latest = [...blogs].sort((a, b) => parse(b.date) - parse(a.date)).slice(0, 3);

    return (
        <section id="writing" className="scroll-mt-20">
            <DrawLine />
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <RevealText className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Writing</RevealText>
                    <Link href="/blogs" className="font-medium text-signal underline-offset-4 hover:underline">
                        All {blogs.length} articles
                    </Link>
                </div>

                <ul className="mt-12 grid gap-10 md:grid-cols-3">
                    {latest.map((post, i) => (
                        <Reveal as="li" key={post.id} delay={i * 0.1}>
                            <Link href={post.link} className="group block">
                                <p className="font-mono text-sm text-muted">
                                    <time>{post.date}</time>, {post.readTime}
                                </p>
                                <span aria-hidden className="mt-4 block h-px w-full origin-left scale-x-[0.15] bg-ember transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                                <h3 className="mt-4 text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-signal">
                                    {post.title}
                                </h3>
                                <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{post.summary}</p>
                            </Link>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
