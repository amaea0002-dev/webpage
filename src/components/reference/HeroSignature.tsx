"use client";

import { useId, type CSSProperties } from "react";
import artwork from "./signature-artwork.json";

export type SignatureDirection = "flow";

/** The box around some region outlines, so a mask covers its own letter and no more. */
function maskBox(regions: string[]) {
  const numbers = regions.flatMap((region) => region.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const xs = numbers.filter((_, index) => index % 2 === 0), ys = numbers.filter((_, index) => index % 2 === 1);
  const x = Math.floor(Math.min(...xs)) - 6, y = Math.floor(Math.min(...ys)) - 6;
  return { x, y, width: Math.ceil(Math.max(...xs)) + 6 - x, height: Math.ceil(Math.max(...ys)) + 6 - y };
}

export default function HeroSignature({ direction = "flow", animated = true, previewTime }: {
  direction?: SignatureDirection;
  animated?: boolean;
  previewTime?: number;
}) {
  const id = `signature-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const design = artwork.variants.find((variant) => variant.id === direction) ?? artwork.variants[0];
  const from = (time: number) => `${Number((time - (previewTime ?? 0)).toFixed(3))}ms`;
  const animationPlayState = previewTime === undefined ? "running" : "paused";
  const pen = (index: number) => ({ animationName: `${id}-stroke-${index}`, animationPlayState, "--delay": from(design.strokes[index].delay), "--duration": `${design.strokes[index].duration}ms` }) as CSSProperties;
  /** Ink is hidden until its first stroke starts, and loses its mask when its last stroke ends. */
  const ink = (indexes: number[]) => {
    const strokes = indexes.map((index) => design.strokes[index]);
    return { animationPlayState, "--ink-start": from(Math.min(...strokes.map((stroke) => stroke.delay))), "--ink-end": from(Math.max(...strokes.map((stroke) => stroke.delay + stroke.duration))) } as CSSProperties;
  };

  return (
    <div className="hero-signature-frame" data-direction={direction} data-animated={animated}
      style={{ "--signature-complete": `${design.complete}ms` } as CSSProperties}>
      <svg key={`${direction}-${previewTime ?? "play"}`} className="hero-signature" viewBox="0 0 1000 230"
        role="img" aria-labelledby={`${id}-title`}>
        <title id={`${id}-title`}>Amaea. Your peace of mind.</title>
        <defs>
          <style>{design.strokes.map((stroke, index) =>
            `@keyframes ${id}-stroke-${index}{0%{stroke-dashoffset:100;opacity:0}.1%{opacity:1}${stroke.frames.filter((frame) => frame.at > 0).map((frame) =>
              `${frame.at}%{stroke-dashoffset:${frame.offset}}`).join("")}}`
          ).join("")}</style>
          {design.strokes.map((stroke, index) => stroke.parent >= 3 && (
            <mask key={index} id={`${id}-region-${index}`} maskUnits="userSpaceOnUse" {...maskBox([stroke.region])}>
              <path d={stroke.region} fill="white" stroke="white" strokeWidth=".8" strokeLinejoin="round" />
            </mask>
          ))}
          {/* Capital strokes overlap so a crossing never leaves a reserved gap. */}
          {artwork.capitalStrokes.map((capital, capitalIndex) => (
            <mask key={capitalIndex} id={`${id}-capital-${capitalIndex}`} maskUnits="userSpaceOnUse" x="45" y="10" width="210" height="170">
              {capital.strokes.map((strokeIndex) => {
                const stroke = design.strokes[strokeIndex];
                return <path key={strokeIndex} className="hero-signature-pen" d={stroke.pen} pathLength="100"
                  fill="none" stroke="white" strokeWidth={stroke.maskWidth} style={pen(strokeIndex)} />;
              })}
            </mask>
          ))}
          {artwork.glyphs.map((glyph, glyphIndex) => glyphIndex > 0 && (
            <mask key={glyphIndex} id={`${id}-mask-${glyphIndex}`} maskUnits="userSpaceOnUse" {...maskBox(glyph.strokes.map((index) => design.strokes[index].region))}>
              {glyph.strokes.map((strokeIndex) => {
                const stroke = design.strokes[strokeIndex];
                return <g key={strokeIndex}>
                  <path className="hero-signature-pen" d={stroke.pen} pathLength="100" mask={`url(#${id}-region-${strokeIndex})`}
                    fill="none" stroke="white" strokeWidth={stroke.maskWidth} style={pen(strokeIndex)} />
                  <path className="hero-signature-pen" d={stroke.pen} pathLength="100"
                    fill="none" stroke="white" strokeWidth="6" style={pen(strokeIndex)} />
                </g>;
              })}
            </mask>
          ))}
          <mask id={`${id}-tail`} maskUnits="userSpaceOnUse" x="450" y="130" width="500" height="45">
            <path className="hero-signature-pen" d={design.strokes[design.tailStroke].pen} pathLength="100"
              fill="none" stroke="white" strokeWidth="3.2"
              style={pen(design.tailStroke)} />
          </mask>
        </defs>
        <g fill="currentColor" className="hero-signature-word">
          {artwork.capitalStrokes.map((capital, index) => <path key={`capital-${index}`} className="hero-signature-ink" d={capital.ink}
            mask={`url(#${id}-capital-${index})`} style={ink(capital.strokes)} />)}
          {artwork.glyphs.map((glyph, index) => index > 0 && <path key={index} className="hero-signature-ink" d={glyph.ink}
            mask={`url(#${id}-mask-${index})`} style={ink(glyph.strokes.filter((stroke) => stroke !== design.tailStroke))} />)}
        </g>
        <path className="hero-signature-ink" d="M468.7 148.9H928" fill="none" stroke="currentColor" strokeWidth="2.1"
          strokeLinecap="round" mask={`url(#${id}-tail)`} style={ink([design.tailStroke])} />
        <text className="hero-signature-tagline" x="545" y="128" textAnchor="start" style={{ animationPlayState, "--delay": from(design.taglineDelay) } as CSSProperties}>
          your peace of mind
        </text>
      </svg>
      <noscript><style>{".hero-signature-pen,.hero-signature-ink{animation:none!important;stroke-dashoffset:0!important}.hero-signature-tagline{animation:none!important;clip-path:none!important;opacity:1!important}"}</style></noscript>
    </div>
  );
}
