module.exports = [
"[externals]/react-dom [external] (react-dom, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react-dom", () => require("react-dom"));

module.exports = mod;
}),
"[project]/src/constants/publicAssets.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** URLs for files in /public (stable after folder moves). */ __turbopack_context__.s([
    "PROFILE_PHOTO",
    ()=>PROFILE_PHOTO,
    "RESUME_PDF",
    ()=>RESUME_PDF
]);
const PROFILE_PHOTO = '/images/profile-photo.png';
const RESUME_PDF = '/documents/Yi-An_Resume.pdf';
}),
"[project]/src/data/experiences.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const experiences = [
    {
        title: 'MAT135 Teaching Assistant',
        period: 'September 2025 - Present',
        organization: 'University of Toronto',
        summary: 'Teaching assistant for first-year calculus courses MAT135 and MAT136.',
        details: [
            'Led weekly tutorials for about 30 undergraduate students, reinforcing core mathematical concepts and structured problem-solving approaches through clear explanations and guided practice.',
            'Evaluated and analyzed student submissions, identifying recurring logical errors and improving structured problem-solving approaches.'
        ]
    },
    {
        title: 'Sidney Smith Commons Assistant',
        period: 'September 2024 - Present',
        organization: 'University of Toronto',
        summary: 'Supported student services through peer guidance and outreach initiatives.',
        details: [
            'Provided peer-to-peer academic support and guided students toward relevant resources, fostering equity, collaboration, and improved information access.',
            'Created and managed engaging social media and video content to promote student services and events, applying communication strategies and basic design/editing tools.'
        ]
    },
    {
        title: 'Summer Camp Counselor',
        period: 'Jun 2025 - Aug 2025',
        organization: 'Camp Taiwan',
        summary: 'Contract full-time camp counselor supporting youth development and group activities.',
        details: [
            'Led 6 week-long camp sessions, mentoring 100+ campers and ensuring a positive environment by fostering collaboration and problem-solving among groups.',
            'Strengthened communication skills through regular interactions with campers, fellow counselors, and parents.',
            'Collaborated with co-counselors to create and implement structured activities, contributing to a supportive camp community.',
            'Location: Wanli District, New Taipei City, Taiwan.'
        ]
    },
    {
        title: 'Writer',
        period: 'Mar 2024 - Nov 2024',
        organization: 'Girls in STEAM',
        summary: 'Created written content highlighting women in STEAM and supporting outreach goals.',
        details: [
            'Created and managed content profiles of women in STEAM, raising awareness for STEAM fields and increasing engagement with over 700 followers.',
            'Coordinated with team members to produce educational resources, helping drive program attendance and supporting young girls interested in STEAM careers.',
            'Remote role.'
        ]
    },
    {
        title: 'Mathematics Tutor',
        period: 'Oct 2022 - Dec 2022',
        organization: 'Schoolhouse.world',
        summary: 'Provided online math tutoring in a short-term self-employed role.',
        details: [
            'Delivered virtual tutoring sessions and helped students strengthen core math concepts.',
            'Self-employed, online position.'
        ]
    }
];
const __TURBOPACK__default__export__ = experiences;
}),
"[project]/src/data/featuredProjects.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const featuredProjects = [
    {
        name: 'TaskTrain',
        detail: 'Angular, GraphQL, MongoDB',
        blurb: 'Scalable UI with robust API integrations and auth flows.'
    },
    {
        name: 'Pitch It Perfect',
        detail: 'React/Next.js, Flask, NLP',
        blurb: 'Speech-processing web app with AI-generated feedback loops.'
    },
    {
        name: 'Soul Sync Dating App',
        detail: 'Java, MongoDB, Clean Architecture',
        blurb: 'Compatibility engine with modular architecture and backend logic.'
    },
    {
        name: 'Personal Website',
        detail: 'Next.js, React, CSS',
        blurb: 'Interactive portfolio with custom animations and page storytelling.'
    },
    {
        name: 'QloUni',
        detail: 'Flask, APIs, CV',
        blurb: 'Weather-aware clothing recommendations with image understanding.'
    }
];
const __TURBOPACK__default__export__ = featuredProjects;
}),
"[project]/src/lib/ideaAtlasLayout.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Deterministic hash for small jitter (stable across renders). */ __turbopack_context__.s([
    "IDEA_ATLAS_CATEGORY_POS",
    ()=>IDEA_ATLAS_CATEGORY_POS,
    "computeGraphEdges",
    ()=>computeGraphEdges,
    "computeIdeaNodePositions",
    ()=>computeIdeaNodePositions,
    "filterEdgesToVisible",
    ()=>filterEdgesToVisible,
    "hashString",
    ()=>hashString
]);
function hashString(s) {
    let h = 5381;
    for(let i = 0; i < s.length; i += 1){
        h = h * 33 ^ s.charCodeAt(i);
    }
    return Math.abs(h);
}
function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
}
const IDEA_ATLAS_CATEGORY_POS = {
    projects: {
        x: 11,
        y: 9
    },
    skills: {
        x: 89,
        y: 9
    },
    interests: {
        x: 11,
        y: 91
    },
    experiences: {
        x: 89,
        y: 91
    }
};
/** Wider vertical bands: top pair uses upper area, bottom pair uses lower area. */ const QUADRANT_BOX = {
    projects: {
        xMin: 6,
        xMax: 42,
        yMin: 5,
        yMax: 44
    },
    skills: {
        xMin: 58,
        xMax: 94,
        yMin: 5,
        yMax: 44
    },
    interests: {
        xMin: 6,
        xMax: 42,
        yMin: 56,
        yMax: 95
    },
    experiences: {
        xMin: 58,
        xMax: 94,
        yMin: 56,
        yMax: 95
    }
};
function repelOverlaps(positions, ids, minDist, iterations) {
    for(let iter = 0; iter < iterations; iter += 1){
        for(let i = 0; i < ids.length; i += 1){
            for(let j = i + 1; j < ids.length; j += 1){
                const a = ids[i];
                const b = ids[j];
                const pa = positions[a];
                const pb = positions[b];
                const dx = pb.x - pa.x;
                const dy = pb.y - pa.y;
                const dist = Math.hypot(dx, dy) || 0.001;
                if (dist < minDist) {
                    const push = (minDist - dist) / 2;
                    const ux = dx / dist;
                    const uy = dy / dist;
                    positions[a].x = clamp(pa.x - ux * push, 6, 94);
                    positions[a].y = clamp(pa.y - uy * push, 10, 90);
                    positions[b].x = clamp(pb.x + ux * push, 6, 94);
                    positions[b].y = clamp(pb.y + uy * push, 10, 90);
                }
            }
        }
    }
}
function computeIdeaNodePositions(brainNodes, visibleIds) {
    const visible = visibleIds instanceof Set ? visibleIds : new Set(visibleIds);
    const byGroup = {
        projects: [],
        skills: [],
        interests: [],
        experiences: []
    };
    for (const id of Object.keys(brainNodes).sort()){
        if (!visible.has(id)) continue;
        const g = brainNodes[id].group;
        if (byGroup[g]) byGroup[g].push(id);
    }
    const positions = {};
    for (const [group, box] of Object.entries(QUADRANT_BOX)){
        const ids = byGroup[group];
        const n = ids.length;
        if (n === 0) continue;
        const cols = Math.max(1, Math.ceil(Math.sqrt(n * 1.2)));
        const rows = Math.ceil(n / cols);
        const cellW = (box.xMax - box.xMin) / (cols + 1);
        const cellH = (box.yMax - box.yMin) / (rows + 1);
        ids.forEach((id, i)=>{
            const col = i % cols;
            const row = Math.floor(i / cols);
            const jx = (hashString(id) % 5 - 2) * 0.45;
            const jy = (hashString(`${id}|y`) % 5 - 2) * 0.45;
            let x = box.xMin + cellW * (col + 1) + jx;
            let y = box.yMin + cellH * (row + 1) + jy;
            x = clamp(x, box.xMin + 1.5, box.xMax - 1.5);
            y = clamp(y, box.yMin + 1.5, box.yMax - 1.5);
            positions[id] = {
                x,
                y
            };
        });
        repelOverlaps(positions, ids, 9, 14);
        ids.forEach((id)=>{
            positions[id].x = clamp(positions[id].x, box.xMin + 1, box.xMax - 1);
            positions[id].y = clamp(positions[id].y, box.yMin + 1, box.yMax - 1);
        });
    }
    return positions;
}
function computeGraphEdges(brainNodes) {
    const seen = new Set();
    const edges = [];
    for (const [from, node] of Object.entries(brainNodes)){
        for (const to of node.connections || []){
            if (!brainNodes[to]) continue;
            const key = [
                from,
                to
            ].sort().join('\0');
            if (seen.has(key)) continue;
            seen.add(key);
            edges.push({
                from,
                to
            });
        }
    }
    return edges;
}
function filterEdgesToVisible(edges, visibleIds) {
    const vis = visibleIds instanceof Set ? visibleIds : new Set(visibleIds);
    return edges.filter((e)=>vis.has(e.from) && vis.has(e.to));
}
}),
"[project]/src/components/home/UniversityCollegeIllustration.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
/**
 * University College (U of T) — central tower much taller than the west pavilion / wings.
 * Distinct features: battlements, three narrow arches, double window, layered portal, right spire.
 */ function UniversityCollegeIllustration({ className }) {
    const ink = '#475569';
    const inkMid = '#64748b';
    const inkLight = '#94a3b8';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 -8 280 118",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("g", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M4 102 Q 90 104 140 102 Q 210 100 276 102",
                    stroke: inkLight,
                    strokeWidth: "0.6",
                    opacity: "0.82"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 22,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: " M 14 103 L 14 54 Q 22 44 34 40 Q 46 28 54 26 Q 62 28 72 36 L 78 37 L 82 3 L 124 3 Q 132 -3 140 -2 Q 146 1 152 11 L 158 22 Q 200 31 262 34 L 274 35 L 274 103 Z ",
                    stroke: ink,
                    strokeWidth: "1.2",
                    fill: "rgba(148, 163, 184, 0.06)"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M 40 38 L 54 26 L 66 36",
                    stroke: inkMid,
                    strokeWidth: "0.48",
                    opacity: "0.75"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 57,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: " M 88 3 L 88 -0.5 M 94 3 L 94 -1.2 M 100 3 L 100 -0.8 M 106 3 L 106 -1.2 M 112 3 L 112 -0.8 M 118 3 L 118 -0.5 ",
                    stroke: ink,
                    strokeWidth: "0.55"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 65,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("g", {
                    stroke: inkMid,
                    strokeWidth: "0.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 92 12 Q 93.5 9.5 95 12 L 95 17"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 100 12 Q 101.5 9.5 103 12 L 103 17"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 108 12 Q 109.5 9.5 111 12 L 111 17"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 79,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M 94 44 Q 108 28 122 44",
                    stroke: ink,
                    strokeWidth: "0.62"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 86,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: " M 100 38 Q 104 32 108 38 L 108 46 M 108 38 Q 112 32 116 38 L 116 46 ",
                    stroke: inkMid,
                    strokeWidth: "0.48"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 91,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: " M 94 103 L 94 72 Q 111 48 128 72 L 128 103 ",
                    stroke: ink,
                    strokeWidth: "0.95"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 101,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M 100 72 Q 111 54 122 72",
                    stroke: inkMid,
                    strokeWidth: "0.44",
                    opacity: "0.85"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 111,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M 104 72 Q 111 60 118 72",
                    stroke: inkLight,
                    strokeWidth: "0.36",
                    opacity: "0.7"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M 124 3 Q 132 -3 140 -2 Q 146 1 152 11",
                    stroke: ink,
                    strokeWidth: "0.7"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 125,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                    d: "M 136 -2 L 136 3",
                    stroke: ink,
                    strokeWidth: "0.45",
                    opacity: "0.9"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 130,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("g", {
                    stroke: inkMid,
                    strokeWidth: "0.48",
                    opacity: "0.85",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 178 78 Q 184 70 190 78 L 190 99"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 200 76 Q 206 68 212 76 L 212 98"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 222 75 Q 228 67 234 75 L 234 97"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 137,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("g", {
                    stroke: inkMid,
                    strokeWidth: "0.48",
                    opacity: "0.82",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 24 86 Q 30 78 36 86 L 36 100"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 144,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                            d: "M 44 82 Q 50 74 56 82 L 56 99"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                    lineNumber: 143,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
            lineNumber: 21,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = UniversityCollegeIllustration;
}),
"[project]/src/components/home/HomePage.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$dom__$5b$external$5d$__$28$react$2d$dom$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react-dom [external] (react-dom, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$publicAssets$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/constants/publicAssets.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experiences.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featuredProjects$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/featuredProjects.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ideaAtlasLayout.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$UniversityCollegeIllustration$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/UniversityCollegeIllustration.js [ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
const IDEA_ATLAS_GROUP_ORDER = {
    projects: 0,
    skills: 1,
    interests: 2,
    experiences: 3
};
const IDEA_ATLAS_GROUP_LABELS = {
    projects: 'Projects',
    skills: 'Skills & tools',
    interests: 'Interests',
    experiences: 'Roles & experience'
};
function HomePage() {
    const HERO_HOLD_TARGET = 0.12;
    const landingRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const touchStartRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const [heroProgress, setHeroProgress] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [heroHoldProgress, setHeroHoldProgress] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [activeBrainCategory, setActiveBrainCategory] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('projects');
    const [activeBrainNode, setActiveBrainNode] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('tasktrain');
    const [ideaAtlasModalOpen, setIdeaAtlasModalOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [ideaAtlasMounted, setIdeaAtlasMounted] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setIdeaAtlasMounted(true);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!ideaAtlasModalOpen) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return ()=>{
            document.body.style.overflow = prev;
        };
    }, [
        ideaAtlasModalOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!ideaAtlasModalOpen) return;
        const onKey = (e)=>{
            if (e.key === 'Escape') setIdeaAtlasModalOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return ()=>window.removeEventListener('keydown', onKey);
    }, [
        ideaAtlasModalOpen
    ]);
    const closeIdeaAtlasModal = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>setIdeaAtlasModalOpen(false), []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!landingRef.current) return;
        const t = Math.max(0, Math.min(1, heroProgress));
        const translateY = -220 + 220 * t;
        const scale = 1.32 - 0.32 * t;
        const rotate = -6 + 6 * t;
        const opacity = t;
        const blur = 14 - 14 * t;
        landingRef.current.style.setProperty('--name-y', `${translateY.toFixed(1)}px`);
        landingRef.current.style.setProperty('--name-scale', scale.toFixed(3));
        landingRef.current.style.setProperty('--name-rotate', `${rotate.toFixed(2)}deg`);
        landingRef.current.style.setProperty('--name-opacity', opacity.toFixed(3));
        landingRef.current.style.setProperty('--name-blur', `${blur.toFixed(2)}px`);
    }, [
        heroProgress
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (heroProgress < 1 && heroHoldProgress !== 0) {
            setHeroHoldProgress(0);
        }
    }, [
        heroProgress,
        heroHoldProgress
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const stepProgress = (delta)=>{
            setHeroProgress((prev)=>{
                const next = Math.max(0, Math.min(1, prev + delta));
                return next;
            });
        };
        const stepHold = (delta)=>{
            setHeroHoldProgress((prev)=>{
                const next = Math.max(0, Math.min(HERO_HOLD_TARGET, prev + delta));
                return next;
            });
        };
        const shouldCaptureAtTop = (deltaY)=>{
            const atTop = window.scrollY <= 0;
            if (!atTop) return false;
            if (deltaY > 0 && (heroProgress < 1 || heroHoldProgress < HERO_HOLD_TARGET)) return true; // fly in + hold before page moves down
            if (deltaY < 0 && heroProgress > 0) return true; // fly out when back at top
            return false;
        };
        const onWheel = (event)=>{
            const direction = Math.sign(event.deltaY);
            if (!direction) return;
            if (!shouldCaptureAtTop(event.deltaY)) return;
            event.preventDefault();
            const amount = Math.abs(event.deltaY) * 0.0012;
            if (direction > 0) {
                if (heroProgress < 1) {
                    stepProgress(amount);
                } else {
                    stepHold(amount * 0.3);
                }
            } else if (heroProgress > 0) {
                stepProgress(-amount);
            }
        };
        const onTouchStart = (event)=>{
            touchStartRef.current = event.touches[0].clientY;
        };
        const onTouchMove = (event)=>{
            event.preventDefault();
            if (touchStartRef.current == null) return;
            const currentY = event.touches[0].clientY;
            const deltaY = touchStartRef.current - currentY;
            if (!shouldCaptureAtTop(deltaY)) {
                touchStartRef.current = currentY;
                return;
            }
            event.preventDefault();
            if (deltaY > 0) {
                if (heroProgress < 1) {
                    stepProgress(deltaY * 0.0022);
                } else {
                    stepHold(deltaY * 0.0009);
                }
            } else if (heroProgress > 0) {
                stepProgress(deltaY * 0.0022);
            }
            touchStartRef.current = currentY;
        };
        const onKeyDown = (event)=>{
            if (window.scrollY > 0) return;
            if ([
                'ArrowDown',
                'PageDown',
                ' ',
                'Spacebar'
            ].includes(event.key)) {
                event.preventDefault();
                if (heroProgress < 1) {
                    stepProgress(0.055);
                } else if (heroHoldProgress < HERO_HOLD_TARGET) {
                    stepHold(0.03);
                }
            }
            if ([
                'ArrowUp',
                'PageUp'
            ].includes(event.key) && heroProgress > 0) {
                event.preventDefault();
                stepProgress(-0.055);
            }
        };
        window.addEventListener('wheel', onWheel, {
            passive: false
        });
        window.addEventListener('touchstart', onTouchStart, {
            passive: false
        });
        window.addEventListener('touchmove', onTouchMove, {
            passive: false
        });
        window.addEventListener('keydown', onKeyDown);
        return ()=>{
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [
        heroProgress,
        heroHoldProgress,
        HERO_HOLD_TARGET
    ]);
    const marqueeHighlights = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].map((item)=>({
                kind: 'experience',
                item
            })),
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featuredProjects$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"].map((item)=>({
                kind: 'project',
                item
            }))
    ];
    const brainCategories = [
        {
            id: 'projects',
            label: 'Projects',
            primaryNodes: [
                'tasktrain',
                'personal-website',
                'pitch-it-perfect'
            ],
            nodes: [
                'tasktrain',
                'pitch-it-perfect',
                'soul-sync',
                'personal-website',
                'qlouni'
            ]
        },
        {
            id: 'skills',
            label: 'Skills',
            primaryNodes: [
                'graphql',
                'react',
                'flask',
                'mongodb'
            ],
            nodes: [
                'react',
                'nextjs',
                'graphql',
                'mongodb',
                'flask',
                'java',
                'data-modeling',
                'api-design',
                'debugging'
            ]
        },
        {
            id: 'interests',
            label: 'Interests',
            primaryNodes: [
                'backend-systems',
                'learning-tools',
                'community'
            ],
            nodes: [
                'dragon-boating',
                'softball',
                'eating-out',
                'backend-systems',
                'learning-tools',
                'software-fundamentals',
                'community',
                'system-design'
            ]
        },
        {
            id: 'experiences',
            label: 'Experiences',
            primaryNodes: [
                'mat135',
                'commons',
                'camp'
            ],
            nodes: [
                'mat135',
                'commons',
                'camp',
                'writer',
                'tutor'
            ]
        }
    ];
    const brainNodes = {
        tasktrain: {
            label: 'TaskTrain',
            type: 'Project',
            group: 'projects',
            summary: 'A scalable full-stack build where I worked across Angular UI, GraphQL services, auth, and MongoDB-backed data flows.',
            connections: [
                'graphql',
                'mongodb',
                'system-design',
                'debugging',
                'backend-systems'
            ]
        },
        'pitch-it-perfect': {
            label: 'Pitch It Perfect',
            type: 'Project',
            group: 'projects',
            summary: 'A speech-feedback app that combined frontend interaction, Flask services, and NLP-powered analysis.',
            connections: [
                'react',
                'nextjs',
                'flask',
                'learning-tools',
                'api-design'
            ]
        },
        'soul-sync': {
            label: 'Soul Sync',
            type: 'Project',
            group: 'projects',
            summary: 'A collaborative project focused on matching logic, Java backend thinking, and clean architecture decisions.',
            connections: [
                'java',
                'mongodb',
                'software-fundamentals',
                'data-modeling'
            ]
        },
        'personal-website': {
            label: 'Personal Website',
            type: 'Project',
            group: 'projects',
            summary: 'An interactive portfolio where I explore storytelling, UI motion, and how to present technical work clearly.',
            connections: [
                'react',
                'nextjs',
                'community',
                'system-design'
            ]
        },
        qlouni: {
            label: 'QloUni',
            type: 'Project',
            group: 'projects',
            summary: 'A project blending Flask, external APIs, and image understanding into a practical recommendation experience.',
            connections: [
                'flask',
                'api-design',
                'learning-tools'
            ]
        },
        react: {
            label: 'React',
            type: 'Skill',
            group: 'skills',
            summary: 'I use React to build interactive interfaces that make technical ideas easier to explore.',
            connections: [
                'pitch-it-perfect',
                'personal-website'
            ]
        },
        nextjs: {
            label: 'Next.js',
            type: 'Skill',
            group: 'skills',
            summary: 'Next.js helps me structure full-stack web apps with clear routing and polished delivery.',
            connections: [
                'pitch-it-perfect',
                'personal-website'
            ]
        },
        graphql: {
            label: 'GraphQL',
            type: 'Skill',
            group: 'skills',
            summary: 'I like GraphQL for modeling connected app data and building flexible frontend-backend communication.',
            connections: [
                'tasktrain',
                'backend-systems'
            ]
        },
        mongodb: {
            label: 'MongoDB',
            type: 'Skill',
            group: 'skills',
            summary: 'MongoDB shows up whenever I am thinking about data structure, retrieval patterns, and application flexibility.',
            connections: [
                'tasktrain',
                'soul-sync',
                'data-modeling'
            ]
        },
        flask: {
            label: 'Flask',
            type: 'Skill',
            group: 'skills',
            summary: 'Flask is one of my go-to tools for lightweight backend services and experimentation.',
            connections: [
                'pitch-it-perfect',
                'qlouni',
                'backend-systems'
            ]
        },
        java: {
            label: 'Java',
            type: 'Skill',
            group: 'skills',
            summary: 'Java connects strongly to my interest in software structure, clarity, and maintainable logic.',
            connections: [
                'soul-sync',
                'software-fundamentals'
            ]
        },
        'data-modeling': {
            label: 'Data Modeling',
            type: 'Skill',
            group: 'skills',
            summary: 'I enjoy the thinking process behind how information should be represented and connected.',
            connections: [
                'tasktrain',
                'soul-sync',
                'mongodb'
            ]
        },
        'api-design': {
            label: 'API Design',
            type: 'Skill',
            group: 'skills',
            summary: 'Designing good interfaces between systems is one of the backend problems I enjoy most.',
            connections: [
                'pitch-it-perfect',
                'qlouni',
                'backend-systems'
            ]
        },
        'backend-systems': {
            label: 'Backend Systems',
            type: 'Interest',
            group: 'interests',
            summary: 'I am especially drawn to the logic behind services, data flow, system structure, and reliability.',
            connections: [
                'tasktrain',
                'graphql',
                'flask',
                'api-design'
            ]
        },
        'learning-tools': {
            label: 'Learning Tools',
            type: 'Interest',
            group: 'interests',
            summary: 'I like building things that help people understand, practice, and improve more clearly.',
            connections: [
                'pitch-it-perfect',
                'qlouni',
                'mat135'
            ]
        },
        'software-fundamentals': {
            label: 'Software Fundamentals',
            type: 'Interest',
            group: 'interests',
            summary: 'I care about writing systems with clean logic, maintainable structure, and strong foundations.',
            connections: [
                'soul-sync',
                'java',
                'system-design'
            ]
        },
        community: {
            label: 'Community',
            type: 'Interest',
            group: 'interests',
            summary: 'A lot of my work is motivated by helping people access information, support, and better experiences.',
            connections: [
                'commons',
                'writer',
                'camp',
                'personal-website',
                'dragon-boating',
                'softball',
                'eating-out'
            ]
        },
        'dragon-boating': {
            label: 'Dragon boating',
            type: 'Interest',
            group: 'interests',
            summary: 'Team paddling that rewards timing, endurance, and trust—community and coordination beyond the keyboard.',
            connections: [
                'community',
                'camp',
                'commons'
            ]
        },
        softball: {
            label: 'Softball',
            type: 'Interest',
            group: 'interests',
            summary: 'Recreational team sport: communication, strategy, and showing up for teammates.',
            connections: [
                'community',
                'camp',
                'mat135'
            ]
        },
        'eating-out': {
            label: 'Eating out',
            type: 'Interest',
            group: 'interests',
            summary: 'Trying food spots around the city with friends—social time and stories away from the screen.',
            connections: [
                'community',
                'writer',
                'personal-website'
            ]
        },
        'system-design': {
            label: 'System Design',
            type: 'Interest',
            group: 'interests',
            summary: 'I like understanding how all the parts of a product fit together, not just isolated features.',
            connections: [
                'tasktrain',
                'personal-website',
                'software-fundamentals'
            ]
        },
        mat135: {
            label: 'MAT135 Teaching Assistant',
            type: 'Experience',
            group: 'experiences',
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"][0].summary,
            connections: [
                'learning-tools',
                'community',
                'softball'
            ]
        },
        commons: {
            label: 'Sidney Smith Commons Assistant',
            type: 'Experience',
            group: 'experiences',
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"][1].summary,
            connections: [
                'community',
                'api-design',
                'dragon-boating'
            ]
        },
        camp: {
            label: 'Summer Camp Counselor',
            type: 'Experience',
            group: 'experiences',
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"][2].summary,
            connections: [
                'community',
                'learning-tools',
                'dragon-boating',
                'softball'
            ]
        },
        writer: {
            label: 'Writer',
            type: 'Experience',
            group: 'experiences',
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"][3].summary,
            connections: [
                'community',
                'software-fundamentals',
                'eating-out'
            ]
        },
        tutor: {
            label: 'Mathematics Tutor',
            type: 'Experience',
            group: 'experiences',
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"][4].summary,
            connections: [
                'learning-tools',
                'community'
            ]
        },
        debugging: {
            label: 'Debugging',
            type: 'Concept',
            group: 'skills',
            summary: 'I enjoy tracing complex logic and turning messy flows into understandable systems.',
            connections: [
                'tasktrain',
                'mat135'
            ]
        }
    };
    const activeNodeData = brainNodes[activeBrainNode];
    const resolvedConnections = activeNodeData ? (()=>{
        const idSet = new Set(activeNodeData.connections || []);
        for (const [id, node] of Object.entries(brainNodes)){
            if (id === activeBrainNode) continue;
            if (node.connections?.includes(activeBrainNode)) idSet.add(id);
        }
        return [
            ...idSet
        ].filter((id)=>brainNodes[id]?.label).map((id)=>({
                id,
                ...brainNodes[id]
            })).sort((a, b)=>{
            const ga = IDEA_ATLAS_GROUP_ORDER[a.group] ?? 9;
            const gb = IDEA_ATLAS_GROUP_ORDER[b.group] ?? 9;
            if (ga !== gb) return ga - gb;
            return a.label.localeCompare(b.label);
        });
    })() : [];
    const connectionGroups = [
        'projects',
        'skills',
        'interests',
        'experiences'
    ].map((group)=>({
            group,
            label: IDEA_ATLAS_GROUP_LABELS[group],
            items: resolvedConnections.filter((c)=>c.group === group)
        })).filter((g)=>g.items.length > 0);
    const visibleBrainNodeIds = new Set();
    brainCategories.forEach((cat)=>{
        const list = cat.id === activeBrainCategory ? cat.nodes : cat.primaryNodes;
        list.forEach((id)=>{
            if (brainNodes[id]) visibleBrainNodeIds.add(id);
        });
    });
    const categoryPositions = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["IDEA_ATLAS_CATEGORY_POS"];
    const ideaNodePositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["computeIdeaNodePositions"])(brainNodes, visibleBrainNodeIds);
    const graphEdges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["filterEdgesToVisible"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["computeGraphEdges"])(brainNodes), visibleBrainNodeIds);
    const handleBrainCategory = (categoryId)=>{
        const category = brainCategories.find((item)=>item.id === categoryId);
        setActiveBrainCategory(categoryId);
        if (category?.nodes?.[0]) {
            setActiveBrainNode(category.nodes[0]);
        }
    };
    const handleBrainNode = (nodeId)=>{
        const node = brainNodes[nodeId];
        if (!node) return;
        setActiveBrainNode(nodeId);
        setActiveBrainCategory(node.group);
        setIdeaAtlasModalOpen(true);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "App landing-root",
        ref: landingRef,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "landing-shell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "hero-scroll-stage",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("header", {
                        className: "landing-hero",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "landing-badge",
                                children: "Portfolio"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 488,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                className: "landing-name hero-fly-in",
                                children: "Yi-An (Kimi) Chu"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 489,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "hero-title",
                                children: "Computer Science"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 490,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "landing-subtitle",
                                children: "I build reliable software and learning-focused products, with a strong interest in backend systems and practical user experience."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 491,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "landing-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "cta-link",
                                        href: "/experience",
                                        children: "Explore experience"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 496,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("a", {
                                        className: "cta-link secondary",
                                        href: "mailto:yian.chu@mail.utoronto.ca",
                                        children: "Contact me"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 499,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 495,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomePage.js",
                        lineNumber: 487,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 486,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            children: "About Me"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 507,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "about-layout about-flat",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "about-image-wrap",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$publicAssets$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["PROFILE_PHOTO"],
                                        alt: "Yi-An (Kimi) Chu profile",
                                        className: "about-profile-image"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 510,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 509,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "about-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            children: "Hi! I am Yi-An (Kimi) Chu, a Computer Science student at the University of Toronto with a strong interest in backend systems, software fundamentals, and building practical tools that support learning and community."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 517,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            children: "I enjoy translating ideas into clean, maintainable products, and I care about clear communication, thoughtful user experience, and reliable implementation."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 523,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 516,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 508,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 506,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section education-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            className: "education-section-title",
                            children: "Education"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 533,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "education-split",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "education-accent",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: "education-accent-line",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 536,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$UniversityCollegeIllustration$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            className: "education-building-svg"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 537,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 535,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "education-body",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                            className: "education-institution",
                                            children: "The University of Toronto"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 540,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "education-degree",
                                            children: "BSc in Computer Science"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 541,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "education-minor",
                                            children: "Minor in Psychology"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 542,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "education-meta",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    children: "Sep 2023 – Apr 2027"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 544,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    className: "education-meta-sep",
                                                    children: "·"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 545,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    children: "Toronto, ON"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 546,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 543,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 539,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 534,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 532,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section brain-map-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "brain-map-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "brain-map-eyebrow",
                                    children: "Interactive Explorer"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 554,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                    children: "Idea Atlas"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 555,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 553,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "brain-map-intro-block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro-lead",
                                    children: "Highlights show first—tap a category (Projects, Skills, …) to reveal every idea in that area. Lines show how ideas link."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 558,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro",
                                    children: "Click an idea on the map to open full details in a pop-up (scroll inside the card if it’s long)."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 562,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 557,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "idea-atlas-shell",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "idea-atlas-stage",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                        className: "idea-atlas-lines",
                                        viewBox: "0 0 100 100",
                                        preserveAspectRatio: "none",
                                        "aria-hidden": "true",
                                        children: [
                                            graphEdges.map(({ from, to })=>{
                                                const a = ideaNodePositions[from];
                                                const b = ideaNodePositions[to];
                                                const touchesActive = activeBrainNode === from || activeBrainNode === to;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("line", {
                                                    x1: a.x,
                                                    y1: a.y,
                                                    x2: b.x,
                                                    y2: b.y,
                                                    className: `atlas-line atlas-line-graph ${touchesActive ? 'is-related' : ''}`
                                                }, `edge-${from}-${to}`, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 582,
                                                    columnNumber: 21
                                                }, this);
                                            }),
                                            brainCategories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("line", {
                                                    x1: "50",
                                                    y1: "50",
                                                    x2: categoryPositions[category.id].x,
                                                    y2: categoryPositions[category.id].y,
                                                    className: `atlas-line ${activeBrainCategory === category.id ? 'is-active' : ''}`
                                                }, category.id, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 593,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 570,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "atlas-core-node",
                                        children: "Kimi"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 604,
                                        columnNumber: 15
                                    }, this),
                                    brainCategories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: `atlas-node atlas-category-node ${activeBrainCategory === category.id ? 'is-active' : ''}`,
                                            style: {
                                                left: `${categoryPositions[category.id].x}%`,
                                                top: `${categoryPositions[category.id].y}%`
                                            },
                                            onClick: ()=>handleBrainCategory(category.id),
                                            children: category.label
                                        }, category.id, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 607,
                                            columnNumber: 17
                                        }, this)),
                                    Array.from(visibleBrainNodeIds).sort().map((nodeId)=>{
                                        const pos = ideaNodePositions[nodeId];
                                        if (!pos) return null;
                                        const inCategory = brainNodes[nodeId].group === activeBrainCategory;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: `atlas-node atlas-child-node ${activeBrainNode === nodeId ? 'is-active' : ''} ${inCategory ? 'is-in-focus-group' : ''}`,
                                            style: {
                                                left: `${pos.x}%`,
                                                top: `${pos.y}%`
                                            },
                                            onClick: ()=>handleBrainNode(nodeId),
                                            children: brainNodes[nodeId].label
                                        }, nodeId, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 628,
                                            columnNumber: 21
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 569,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 568,
                            columnNumber: 11
                        }, this),
                        ideaAtlasMounted && ideaAtlasModalOpen && activeNodeData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$dom__$5b$external$5d$__$28$react$2d$dom$2c$__cjs$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "idea-atlas-modal-backdrop",
                            role: "presentation",
                            onClick: closeIdeaAtlasModal,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "idea-atlas-modal",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-labelledby": "idea-atlas-modal-title",
                                onClick: (e)=>e.stopPropagation(),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "idea-atlas-modal-close",
                                        onClick: closeIdeaAtlasModal,
                                        "aria-label": "Close details",
                                        children: "×"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 661,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "idea-atlas-popup-main",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "brain-map-type",
                                                children: activeNodeData.type
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 670,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                className: "idea-atlas-popup-title",
                                                id: "idea-atlas-modal-title",
                                                children: activeNodeData.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 671,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "idea-atlas-summary",
                                                children: activeNodeData.summary
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 677,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 669,
                                        columnNumber: 19
                                    }, this),
                                    connectionGroups.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "idea-atlas-connections",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-connection-flow",
                                            role: "navigation",
                                            "aria-label": "Related ideas",
                                            children: connectionGroups.map(({ group, label, items })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: `idea-atlas-connection-cluster idea-atlas-cluster--${group}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                            className: "idea-atlas-cluster-label",
                                                            children: label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                            lineNumber: 691,
                                                            columnNumber: 29
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                                            className: "idea-atlas-connection-branches",
                                                            children: items.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        className: "idea-atlas-connection-node",
                                                                        onClick: ()=>handleBrainNode(c.id),
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                            className: "idea-atlas-connection-body",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                                    className: "idea-atlas-connection-title",
                                                                                    children: c.label
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                                    lineNumber: 701,
                                                                                    columnNumber: 39
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                                    className: "idea-atlas-connection-kind",
                                                                                    children: c.type
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                                    lineNumber: 704,
                                                                                    columnNumber: 39
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                            lineNumber: 700,
                                                                            columnNumber: 37
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                                        lineNumber: 695,
                                                                        columnNumber: 35
                                                                    }, this)
                                                                }, c.id, false, {
                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                    lineNumber: 694,
                                                                    columnNumber: 33
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                            lineNumber: 692,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, group, true, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 687,
                                                    columnNumber: 27
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 681,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 680,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 654,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 649,
                            columnNumber: 15
                        }, this), document.body)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 552,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            children: "Projects & experience"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 724,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "experience-marquee",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "experience-track",
                                children: [
                                    ...marqueeHighlights,
                                    ...marqueeHighlights
                                ].map((entry, index)=>entry.kind === 'experience' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                                        className: "preview-card exp-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                children: entry.item.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 733,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "preview-meta",
                                                children: [
                                                    entry.item.organization,
                                                    " • ",
                                                    entry.item.period
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 734,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                children: entry.item.summary
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 737,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `exp-${entry.item.title}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 729,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                                        className: "preview-card exp-card exp-card-project",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                children: entry.item.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 744,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "preview-meta",
                                                children: [
                                                    entry.item.detail,
                                                    " • Project"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 745,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                children: entry.item.blurb
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 748,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `proj-${entry.item.name}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 740,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 726,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 725,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "landing-actions section-actions",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "cta-link",
                                href: "/experience",
                                children: "More experiences"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 755,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 754,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 723,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomePage.js",
            lineNumber: 485,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomePage.js",
        lineNumber: 484,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = HomePage;
}),
"[project]/pages/index.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomeRoute
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomePage$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/HomePage.js [ssr] (ecmascript)");
;
;
;
function HomeRoute() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                        children: "Yi-An(Kimi) Chu | Portfolio"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 8,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "Yi-An Chu personal portfolio website."
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "viewport",
                        content: "width=device-width, initial-scale=1"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/index.js",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomePage$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/pages/index.js",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0bu6yed._.js.map