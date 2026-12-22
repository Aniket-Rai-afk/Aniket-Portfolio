import Link from "next/link";
import { blogs } from "@/lib/posts";

const parse = (d: string) => new Date(d).getTime();

export function Writing() {
    const latest = [...blogs].sort((a, b) => parse(b.date) - parse(a.date)).slice(0, 3);

    return (
        <section id="writing" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <h2 className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Writing</h2>
                    <Link href="/blogs" className="font-medium text-signal underline-offset-4 hover:underline">
                        All {blogs.length} articles
                    </Link>
                </div>

                <ul className="mt-12 grid gap-10 md:grid-cols-3">
                    {latest.map((post) => (
                        <li key={post.id}>
                            <Link href={post.link} className="group block">
                                <p className="font-mono text-sm text-muted">
                                    <time>{post.date}</time>, {post.readTime}
                                </p>
                                <h3 className="mt-3 text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-signal">
                                    {post.title}
                                </h3>
                                <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{post.summary}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
