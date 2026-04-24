"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { AGENTS } from "@/lib/data";
import { StaggerGroup, staggerItem } from "@/components/scroll-reveal";

export function AgentsWall() {
  return (
    <StaggerGroup
      className="grid grid-cols-2 md:grid-cols-4 gap-px bg-ink border border-ink"
      stagger={0.06}
    >
      {AGENTS.slice(0, 8).map((agent) => (
        <motion.div key={agent.slug} variants={staggerItem}>
          <Link
            href={`/agents/${agent.slug}`}
            className="group block bg-paper aspect-[3/4] relative overflow-hidden"
          >
            <Image
              src={agent.portrait}
              alt={agent.name}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-ink/45 group-hover:bg-ink/10 transition-colors duration-500" />
            <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 text-paper">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/75">
                {agent.region}
              </p>
              <h3 className="text-base md:text-lg tracking-tight mt-1 leading-tight">
                {agent.name}
              </h3>
              <p className="text-[12px] text-paper/85 leading-snug mt-0.5">
                {agent.title}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60 mt-2 border-t border-paper/25 pt-2">
                {agent.languages.length} languages · joined {agent.joinedYear}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </StaggerGroup>
  );
}
