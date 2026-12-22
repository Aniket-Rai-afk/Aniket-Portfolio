"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { LazyImage } from './lazy-image';
import { blogs } from '@/lib/posts';


export function BlogSection() {
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    // Extract unique tags and count them
    const tagsCount: Record<string, number> = {};
    blogs.forEach((post) => {
        post.tags.forEach(tag => {
            tagsCount[tag] = (tagsCount[tag] || 0) + 1;
        });
    });

    const uniqueTags = Object.keys(tagsCount).sort();

    const filteredBlogs = selectedTag
        ? blogs.filter(b => b.tags.includes(selectedTag))
        : blogs;

    return (
        <div className="relative mx-auto w-full max-w-6xl grow text-white py-12 px-5 md:px-8">
            <div
                aria-hidden
                className="absolute inset-0 isolate contain-strict -z-10 opacity-60 pointer-events-none"
            >
                <div className="-rotate-45 bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,rgba(255,122,61,0.1)_0,rgba(91,140,255,0.05)_50%,rgba(0,0,0,0)_80%)] absolute top-0 left-0 h-[800px] w-[600px] -translate-y-87.5 rounded-full" />
            </div>
            <div className="space-y-4 py-8 mb-6">
                <h1 className="font-semiwide text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
                    Writing
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl">
                    Breakdowns of breaches, outages and network engineering: what failed, why, and what to change.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mb-12">
                <div className="flex flex-wrap gap-2 items-center">
                    <button
                        onClick={() => setSelectedTag(null)}
                        className={`px-4 py-2 text-sm rounded-full transition-colors border ${selectedTag === null
                            ? 'bg-white text-black border-white'
                            : 'bg-[#121b2f] text-gray-400 border-white/10 hover:border-[#5b8cff]/50 hover:bg-[#121b2f]/80'
                            }`}
                    >
                        All Articles ({blogs.length})
                    </button>
                    {uniqueTags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => setSelectedTag(tag)}
                            className={`px-4 py-2 text-sm rounded-full transition-colors border ${selectedTag === tag
                                ? 'bg-[#ff7a3d] text-black border-[#ff7a3d]'
                                : 'bg-[#121b2f] text-gray-400 border-white/10 hover:border-[#5b8cff]/50 hover:bg-[#121b2f]/80'
                                }`}
                        >
                            {tag} ({tagsCount[tag]})
                        </button>
                    ))}
                </div>
            </div>

            <div className="absolute inset-x-0 h-px w-full border-b border-dashed border-white/10" />

            <div className="grid pt-8 md:grid-cols-2 lg:grid-cols-3 z-10 gap-x-6 gap-y-12">
                {filteredBlogs.map((blog) => (
                    <Link
                        href={blog.link}
                        key={blog.id}
                        className="group flex flex-col gap-4 rounded-xl p-3 bg-[#0b1222]/50 hover:bg-[#121b2f]/80 border border-transparent hover:border-white/5 transition-all duration-300"
                    >
                        <LazyImage
                            src={blog.image}
                            fallback="https://placehold.co/640x360?text=fallback-image"
                            inView={true}
                            alt={blog.title}
                            ratio={16 / 9}
                            className="transition-transform duration-700 group-hover:scale-[1.03] group-hover:rotate-1"
                        />
                        <div className="space-y-3 px-1 pb-1">
                            <div className="flex flex-wrap gap-2 mt-1">
                                {blog.tags.slice(0, 2).map((tag, i) => (
                                    <span key={i} className="text-[#ff7a3d] text-xs font-mono bg-[#ff7a3d]/10 px-2 py-0.5 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <h2 className="line-clamp-2 text-xl leading-snug font-bold text-white group-hover:text-[#5b8cff] transition-colors">
                                {blog.title}
                            </h2>
                            <p className="text-gray-400 line-clamp-3 text-sm leading-relaxed">
                                {blog.summary}
                            </p>
                            <div className="text-gray-500 font-mono flex items-center gap-2 text-[11px] sm:text-xs pt-2">
                                <p>by {blog.author}</p>
                                <div className="bg-gray-600 size-1 rounded-full" />
                                <p>{blog.date}</p>
                                <div className="bg-gray-600 size-1 rounded-full" />
                                <p>{blog.readTime}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
