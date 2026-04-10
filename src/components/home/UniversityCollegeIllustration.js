import React from 'react';

/**
 * University of Toronto — University College (west front), after the real façade:
 * tall crenellated tower, large arched portal with steps, biforate window above,
 * symmetric wings with arched fenestration, mansard-capped end pavilions, tree at right.
 */
function UniversityCollegeIllustration({ className }) {
  const ink = '#475569';
  const inkMid = '#64748b';
  const inkLight = '#94a3b8';
  const treeFill = 'rgba(34, 197, 94, 0.18)';
  const treeStroke = '#4a7c59';

  return (
    <svg
      className={className}
      viewBox="0 -46 420 182"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Ground / lawn line */}
        <path
          d="M6 132 Q 120 134 210 132 Q 300 130 414 132"
          stroke={inkLight}
          strokeWidth="0.5"
          opacity="0.75"
        />

        {/* Main façade: single connected outline — tower dominates; wings + mansard pavilions */}
        <path
          d="
            M 14 132
            L 406 132
            L 406 48
            L 398 36
            L 384 26
            L 368 22
            L 352 22
            L 338 28
            L 322 42
            L 302 48
            L 278 50
            L 250 48
            L 250 -34
            L 170 -34
            L 170 48
            L 162 44
            L 142 48
            L 118 50
            L 96 46
            L 82 38
            L 68 26
            L 52 22
            L 38 28
            L 22 44
            L 14 52
            Z
          "
          stroke={ink}
          strokeWidth="1.05"
          fill="rgba(148, 163, 184, 0.06)"
        />

        {/* Left pavilion mansard + cresting hint */}
        <path
          d="M 38 28 L 52 22 L 68 26 L 82 38"
          stroke={inkMid}
          strokeWidth="0.5"
          opacity="0.85"
        />
        <path
          d="M 44 24 L 48 20 M 56 22 L 60 18 M 64 26 L 68 22"
          stroke={inkLight}
          strokeWidth="0.35"
          opacity="0.7"
        />

        {/* Right pavilion (before tree) */}
        <path
          d="M 338 28 L 352 22 L 368 26 L 384 36"
          stroke={inkMid}
          strokeWidth="0.5"
          opacity="0.85"
        />
        <path
          d="M 344 24 L 348 20 M 356 22 L 360 18 M 364 26 L 368 22"
          stroke={inkLight}
          strokeWidth="0.35"
          opacity="0.7"
        />

        {/* Battlements */}
        <path
          d="
            M 174 -34 L 174 -39
            M 182 -34 L 182 -40
            M 190 -34 L 190 -39.5
            M 198 -34 L 198 -40
            M 206 -34 L 206 -39.5
            M 214 -34 L 214 -40
            M 222 -34 L 222 -39.5
            M 230 -34 L 230 -40
            M 238 -34 L 238 -39.5
            M 246 -34 L 246 -40
          "
          stroke={ink}
          strokeWidth="0.48"
        />

        {/* Corner turret / pinnacle (tower roof, right — as on UC) */}
        <path
          d="M 246 -34 L 252 -44 L 258 -34 M 252 -44 L 252 -38"
          stroke={ink}
          strokeWidth="0.55"
        />

        {/* Three narrow lancet windows under battlements */}
        <g stroke={inkMid} strokeWidth="0.42">
          <path d="M 186 -8 Q 188 -14 190 -8 L 190 2" />
          <path d="M 208 -8 Q 210 -14 212 -8 L 212 2" />
          <path d="M 230 -8 Q 232 -14 234 -8 L 234 2" />
        </g>

        {/* Large decorative arch with biforate (two arched lights) */}
        <path
          d="M 182 42 Q 210 6 238 42"
          stroke={ink}
          strokeWidth="0.62"
        />
        <path
          d="M 192 38 Q 198 22 204 38 L 204 40 M 216 38 Q 222 22 228 38 L 228 40"
          stroke={inkMid}
          strokeWidth="0.4"
          opacity="0.9"
        />
        <path
          d="M 188 36 L 188 42 M 232 36 L 232 42"
          stroke={inkLight}
          strokeWidth="0.3"
          opacity="0.65"
        />

        {/* Grand portal: nested arches + steps */}
        <path
          d="M 188 132 L 188 78 Q 210 52 232 78 L 232 132"
          stroke={ink}
          strokeWidth="0.95"
        />
        <path
          d="M 194 132 L 194 84 Q 210 66 226 84 L 226 132"
          stroke={inkMid}
          strokeWidth="0.45"
          opacity="0.88"
        />
        <path
          d="M 200 132 L 200 90 Q 210 78 220 90 L 220 132"
          stroke={inkLight}
          strokeWidth="0.34"
          opacity="0.72"
        />
        {/* Steps */}
        <path
          d="M 176 128 L 244 128 M 180 124 L 240 124 M 184 120 L 236 120"
          stroke={inkMid}
          strokeWidth="0.4"
          opacity="0.8"
        />

        {/* Wing: row of arched windows (left) */}
        <g stroke={inkMid} strokeWidth="0.38" opacity="0.88">
          <path d="M 28 96 Q 32 88 36 96 L 36 124" />
          <path d="M 48 96 Q 52 88 56 96 L 56 124" />
          <path d="M 68 96 Q 72 88 76 96 L 76 124" />
          <path d="M 88 96 Q 92 88 96 96 L 96 122" />
          <path d="M 108 94 Q 112 86 116 94 L 116 120" />
          <path d="M 128 94 Q 132 86 136 94 L 136 118" />
          <path d="M 148 92 Q 152 84 156 92 L 156 118" />
        </g>

        {/* Wing: row of arched windows (right, partly behind tree) */}
        <g stroke={inkMid} strokeWidth="0.38" opacity="0.88">
          <path d="M 264 92 Q 268 84 272 92 L 272 118" />
          <path d="M 284 94 Q 288 86 292 94 L 292 120" />
          <path d="M 304 96 Q 308 88 312 96 L 312 122" />
          <path d="M 324 96 Q 328 88 332 96 L 332 124" />
          <path d="M 344 96 Q 348 88 352 96 L 352 124" />
          <path d="M 364 96 Q 368 88 372 96 L 372 124" />
          <path d="M 380 96 Q 384 88 388 96 L 388 124" />
        </g>

        {/* Ivy suggestion — left wing (photo) */}
        <path
          d="M 20 112 Q 24 100 22 88 M 18 104 Q 26 96 24 84"
          stroke="#5b7a5e"
          strokeWidth="0.35"
          opacity="0.45"
        />
      </g>

      {/* Tree: overlaps right pavilion & wing like the photograph */}
      <g strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
        <path
          d="M 322 132 L 328 78 L 334 132"
          stroke={treeStroke}
          strokeWidth="0.95"
          fill="none"
        />
        <path
          d="
            M 328 82
            C 298 72 286 58 298 44
            C 308 32 330 30 352 40
            C 378 52 384 72 366 88
            C 348 100 336 96 328 82
            Z
          "
          fill={treeFill}
          stroke={treeStroke}
          strokeWidth="0.48"
        />
        <path
          d="M 302 56 Q 328 46 358 54 M 292 70 Q 328 62 372 70"
          stroke={treeStroke}
          strokeWidth="0.32"
          opacity="0.5"
          fill="none"
        />
        <ellipse
          cx="330"
          cy="128"
          rx="42"
          ry="5"
          fill="rgba(148, 163, 184, 0.12)"
          stroke="none"
        />
      </g>
    </svg>
  );
}

export default UniversityCollegeIllustration;
