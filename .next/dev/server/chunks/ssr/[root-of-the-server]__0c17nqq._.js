module.exports = [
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
"[project]/src/components/home/HomePage.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$publicAssets$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/constants/publicAssets.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experiences.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featuredProjects$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/featuredProjects.js [ssr] (ecmascript)");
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
            nodes: [
                'react',
                'nextjs',
                'graphql',
                'mongodb',
                'flask',
                'java',
                'data-modeling',
                'api-design'
            ]
        },
        {
            id: 'interests',
            label: 'Interests',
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
    const activeCategoryData = brainCategories.find((category)=>category.id === activeBrainCategory);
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
    const categoryPositions = {
        projects: {
            x: 18,
            y: 24
        },
        skills: {
            x: 82,
            y: 24
        },
        interests: {
            x: 18,
            y: 76
        },
        experiences: {
            x: 82,
            y: 76
        }
    };
    const categoryMeshEdges = [
        [
            'projects',
            'skills'
        ],
        [
            'skills',
            'experiences'
        ],
        [
            'experiences',
            'interests'
        ],
        [
            'interests',
            'projects'
        ],
        [
            'projects',
            'experiences'
        ],
        [
            'skills',
            'interests'
        ]
    ];
    const orbitPositions = [
        {
            x: 30,
            y: 16
        },
        {
            x: 70,
            y: 16
        },
        {
            x: 18,
            y: 48
        },
        {
            x: 82,
            y: 48
        },
        {
            x: 30,
            y: 80
        },
        {
            x: 70,
            y: 80
        },
        {
            x: 50,
            y: 28
        },
        {
            x: 50,
            y: 72
        }
    ];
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
                                lineNumber: 445,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                className: "landing-name hero-fly-in",
                                children: "Yi-An (Kimi) Chu"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 446,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "hero-title",
                                children: "Computer Science"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 447,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "landing-subtitle",
                                children: "I build reliable software and learning-focused products, with a strong interest in backend systems and practical user experience."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 448,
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
                                        lineNumber: 453,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("a", {
                                        className: "cta-link secondary",
                                        href: "mailto:yian.chu@mail.utoronto.ca",
                                        children: "Contact me"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 456,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 452,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomePage.js",
                        lineNumber: 444,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 443,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            children: "About Me"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 464,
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
                                        lineNumber: 467,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 466,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "about-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            children: "Hi! I am Yi-An (Kimi) Chu, a Computer Science student at the University of Toronto with a strong interest in backend systems, software fundamentals, and building practical tools that support learning and community."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 474,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            children: "I enjoy translating ideas into clean, maintainable products, and I care about clear communication, thoughtful user experience, and reliable implementation."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 480,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 473,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 465,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 463,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            children: "Education"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 490,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                            className: "preview-card education-card flat-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                    children: "The University of Toronto"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 492,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "preview-meta",
                                    children: "BSc in Computer Science, Minor in Psychology"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 493,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "Sep 2023 - Apr 2027 • Toronto, ON"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 494,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 491,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 489,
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
                                    lineNumber: 500,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                    children: "Idea Atlas"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 501,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 499,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "brain-map-intro-block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro-lead",
                                    children: "Projects, skills, experiences, and interests all connect—browse the map to see how."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 504,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro",
                                    children: "Click around to explore the ideas, tools, and work that shape how I build."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 508,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 503,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "idea-atlas-shell",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "idea-atlas-stage",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                            className: "idea-atlas-lines",
                                            viewBox: "0 0 100 100",
                                            preserveAspectRatio: "none",
                                            "aria-hidden": "true",
                                            children: [
                                                categoryMeshEdges.map(([fromId, toId])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("line", {
                                                        x1: categoryPositions[fromId].x,
                                                        y1: categoryPositions[fromId].y,
                                                        x2: categoryPositions[toId].x,
                                                        y2: categoryPositions[toId].y,
                                                        className: "atlas-line atlas-line-mesh"
                                                    }, `mesh-${fromId}-${toId}`, false, {
                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                        lineNumber: 523,
                                                        columnNumber: 19
                                                    }, this)),
                                                brainCategories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("line", {
                                                        x1: "50",
                                                        y1: "50",
                                                        x2: categoryPositions[category.id].x,
                                                        y2: categoryPositions[category.id].y,
                                                        className: `atlas-line ${activeBrainCategory === category.id ? 'is-active' : ''}`
                                                    }, category.id, false, {
                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                        lineNumber: 533,
                                                        columnNumber: 19
                                                    }, this)),
                                                activeCategoryData?.nodes.map((nodeId, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("line", {
                                                        x1: categoryPositions[activeCategoryData.id].x,
                                                        y1: categoryPositions[activeCategoryData.id].y,
                                                        x2: orbitPositions[index % orbitPositions.length].x,
                                                        y2: orbitPositions[index % orbitPositions.length].y,
                                                        className: `atlas-line atlas-line-secondary ${activeBrainNode === nodeId ? 'is-active' : ''}`
                                                    }, `${activeCategoryData.id}-${nodeId}`, false, {
                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                        lineNumber: 543,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 516,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "atlas-core-node",
                                            children: "Kimi"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 554,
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
                                                lineNumber: 557,
                                                columnNumber: 17
                                            }, this)),
                                        activeCategoryData?.nodes.map((nodeId, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `atlas-node atlas-child-node ${activeBrainNode === nodeId ? 'is-active' : ''}`,
                                                style: {
                                                    left: `${orbitPositions[index % orbitPositions.length].x}%`,
                                                    top: `${orbitPositions[index % orbitPositions.length].y}%`
                                                },
                                                onClick: ()=>handleBrainNode(nodeId),
                                                children: brainNodes[nodeId].label
                                            }, nodeId, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 572,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 515,
                                    columnNumber: 13
                                }, this),
                                activeNodeData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "idea-atlas-popup",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-popup-main",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "brain-map-type",
                                                    children: activeNodeData.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 590,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                    className: "idea-atlas-popup-title",
                                                    children: activeNodeData.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 591,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "idea-atlas-summary",
                                                    children: activeNodeData.summary
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 592,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 589,
                                            columnNumber: 17
                                        }, this),
                                        connectionGroups.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-connections",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "brain-sidebar-label",
                                                    children: "Connected ideas"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 596,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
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
                                                                    lineNumber: 607,
                                                                    columnNumber: 27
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
                                                                                            lineNumber: 617,
                                                                                            columnNumber: 37
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                                            className: "idea-atlas-connection-kind",
                                                                                            children: c.type
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                                            lineNumber: 620,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                                    lineNumber: 616,
                                                                                    columnNumber: 35
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/home/HomePage.js",
                                                                                lineNumber: 611,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, c.id, false, {
                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                            lineNumber: 610,
                                                                            columnNumber: 31
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                    lineNumber: 608,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, group, true, {
                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                            lineNumber: 603,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 597,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 595,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 588,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 514,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 498,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            children: "Projects & experience"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 639,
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
                                                lineNumber: 648,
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
                                                lineNumber: 649,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                children: entry.item.summary
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 652,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `exp-${entry.item.title}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 644,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                                        className: "preview-card exp-card exp-card-project",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                children: entry.item.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 659,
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
                                                lineNumber: 660,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                children: entry.item.blurb
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 663,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `proj-${entry.item.name}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 655,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 641,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 640,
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
                                lineNumber: 670,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 669,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 638,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomePage.js",
            lineNumber: 442,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomePage.js",
        lineNumber: 441,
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0c17nqq._.js.map