(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[turbopack]/browser/dev/hmr-client/hmr-client.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/// <reference path="../../../shared/runtime/runtime-types.d.ts" />
/// <reference path="../../../shared/runtime/dev-globals.d.ts" />
/// <reference path="../../../shared/runtime/dev-protocol.d.ts" />
/// <reference path="../../../shared/runtime/dev-extensions.ts" />
__turbopack_context__.s([
    "connect",
    ()=>connect,
    "setHooks",
    ()=>setHooks,
    "subscribeToUpdate",
    ()=>subscribeToUpdate
]);
function connect({ addMessageListener, sendMessage, onUpdateError = console.error }) {
    addMessageListener((msg)=>{
        switch(msg.type){
            case 'turbopack-connected':
                handleSocketConnected(sendMessage);
                break;
            default:
                try {
                    if (Array.isArray(msg.data)) {
                        for(let i = 0; i < msg.data.length; i++){
                            handleSocketMessage(msg.data[i]);
                        }
                    } else {
                        handleSocketMessage(msg.data);
                    }
                    applyAggregatedUpdates();
                } catch (e) {
                    console.warn('[Fast Refresh] performing full reload\n\n' + "Fast Refresh will perform a full reload when you edit a file that's imported by modules outside of the React rendering tree.\n" + 'You might have a file which exports a React component but also exports a value that is imported by a non-React component file.\n' + 'Consider migrating the non-React component export to a separate file and importing it into both files.\n\n' + 'It is also possible the parent component of the component you edited is a class component, which disables Fast Refresh.\n' + 'Fast Refresh requires at least one parent function component in your React tree.');
                    onUpdateError(e);
                    location.reload();
                }
                break;
        }
    });
    const queued = globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS;
    if (queued != null && !Array.isArray(queued)) {
        throw new Error('A separate HMR handler was already registered');
    }
    globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS = {
        push: ([chunkPath, callback])=>{
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    };
    if (Array.isArray(queued)) {
        for (const [chunkPath, callback] of queued){
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    }
}
const updateCallbackSets = new Map();
function sendJSON(sendMessage, message) {
    sendMessage(JSON.stringify(message));
}
function resourceKey(resource) {
    return JSON.stringify({
        path: resource.path,
        headers: resource.headers || null
    });
}
function subscribeToUpdates(sendMessage, resource) {
    sendJSON(sendMessage, {
        type: 'turbopack-subscribe',
        ...resource
    });
    return ()=>{
        sendJSON(sendMessage, {
            type: 'turbopack-unsubscribe',
            ...resource
        });
    };
}
function handleSocketConnected(sendMessage) {
    for (const key of updateCallbackSets.keys()){
        subscribeToUpdates(sendMessage, JSON.parse(key));
    }
}
// we aggregate all pending updates until the issues are resolved
const chunkListsWithPendingUpdates = new Map();
function aggregateUpdates(msg) {
    const key = resourceKey(msg.resource);
    let aggregated = chunkListsWithPendingUpdates.get(key);
    if (aggregated) {
        aggregated.instruction = mergeChunkListUpdates(aggregated.instruction, msg.instruction);
    } else {
        chunkListsWithPendingUpdates.set(key, msg);
    }
}
function applyAggregatedUpdates() {
    if (chunkListsWithPendingUpdates.size === 0) return;
    hooks.beforeRefresh();
    for (const msg of chunkListsWithPendingUpdates.values()){
        triggerUpdate(msg);
    }
    chunkListsWithPendingUpdates.clear();
    finalizeUpdate();
}
function mergeChunkListUpdates(updateA, updateB) {
    let chunks;
    if (updateA.chunks != null) {
        if (updateB.chunks == null) {
            chunks = updateA.chunks;
        } else {
            chunks = mergeChunkListChunks(updateA.chunks, updateB.chunks);
        }
    } else if (updateB.chunks != null) {
        chunks = updateB.chunks;
    }
    let merged;
    if (updateA.merged != null) {
        if (updateB.merged == null) {
            merged = updateA.merged;
        } else {
            // Since `merged` is an array of updates, we need to merge them all into
            // one, consistent update.
            // Since there can only be `EcmascriptMergeUpdates` in the array, there is
            // no need to key on the `type` field.
            let update = updateA.merged[0];
            for(let i = 1; i < updateA.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateA.merged[i]);
            }
            for(let i = 0; i < updateB.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateB.merged[i]);
            }
            merged = [
                update
            ];
        }
    } else if (updateB.merged != null) {
        merged = updateB.merged;
    }
    return {
        type: 'ChunkListUpdate',
        chunks,
        merged
    };
}
function mergeChunkListChunks(chunksA, chunksB) {
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    return chunks;
}
function mergeChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted' || updateA.type === 'deleted' && updateB.type === 'added') {
        return undefined;
    }
    if (updateB.type === 'total') {
        // A total update replaces the entire chunk, so it supersedes any prior update.
        return updateB;
    }
    if (updateA.type === 'partial') {
        invariant(updateA.instruction, 'Partial updates are unsupported');
    }
    if (updateB.type === 'partial') {
        invariant(updateB.instruction, 'Partial updates are unsupported');
    }
    return undefined;
}
function mergeChunkListEcmascriptMergedUpdates(mergedA, mergedB) {
    const entries = mergeEcmascriptChunkEntries(mergedA.entries, mergedB.entries);
    const chunks = mergeEcmascriptChunksUpdates(mergedA.chunks, mergedB.chunks);
    return {
        type: 'EcmascriptMergedUpdate',
        entries,
        chunks
    };
}
function mergeEcmascriptChunkEntries(entriesA, entriesB) {
    return {
        ...entriesA,
        ...entriesB
    };
}
function mergeEcmascriptChunksUpdates(chunksA, chunksB) {
    if (chunksA == null) {
        return chunksB;
    }
    if (chunksB == null) {
        return chunksA;
    }
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeEcmascriptChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    if (Object.keys(chunks).length === 0) {
        return undefined;
    }
    return chunks;
}
function mergeEcmascriptChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted') {
        // These two completely cancel each other out.
        return undefined;
    }
    if (updateA.type === 'deleted' && updateB.type === 'added') {
        const added = [];
        const deleted = [];
        const deletedModules = new Set(updateA.modules ?? []);
        const addedModules = new Set(updateB.modules ?? []);
        for (const moduleId of addedModules){
            if (!deletedModules.has(moduleId)) {
                added.push(moduleId);
            }
        }
        for (const moduleId of deletedModules){
            if (!addedModules.has(moduleId)) {
                deleted.push(moduleId);
            }
        }
        if (added.length === 0 && deleted.length === 0) {
            return undefined;
        }
        return {
            type: 'partial',
            added,
            deleted
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'partial') {
        const added = new Set([
            ...updateA.added ?? [],
            ...updateB.added ?? []
        ]);
        const deleted = new Set([
            ...updateA.deleted ?? [],
            ...updateB.deleted ?? []
        ]);
        if (updateB.added != null) {
            for (const moduleId of updateB.added){
                deleted.delete(moduleId);
            }
        }
        if (updateB.deleted != null) {
            for (const moduleId of updateB.deleted){
                added.delete(moduleId);
            }
        }
        return {
            type: 'partial',
            added: [
                ...added
            ],
            deleted: [
                ...deleted
            ]
        };
    }
    if (updateA.type === 'added' && updateB.type === 'partial') {
        const modules = new Set([
            ...updateA.modules ?? [],
            ...updateB.added ?? []
        ]);
        for (const moduleId of updateB.deleted ?? []){
            modules.delete(moduleId);
        }
        return {
            type: 'added',
            modules: [
                ...modules
            ]
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'deleted') {
        // We could eagerly return `updateB` here, but this would potentially be
        // incorrect if `updateA` has added modules.
        const modules = new Set(updateB.modules ?? []);
        if (updateA.added != null) {
            for (const moduleId of updateA.added){
                modules.delete(moduleId);
            }
        }
        return {
            type: 'deleted',
            modules: [
                ...modules
            ]
        };
    }
    // Any other update combination is invalid.
    return undefined;
}
function invariant(_, message) {
    throw new Error(`Invariant: ${message}`);
}
const CRITICAL = [
    'bug',
    'error',
    'fatal'
];
function compareByList(list, a, b) {
    const aI = list.indexOf(a) + 1 || list.length;
    const bI = list.indexOf(b) + 1 || list.length;
    return aI - bI;
}
const chunksWithIssues = new Map();
function emitIssues() {
    const issues = [];
    const deduplicationSet = new Set();
    for (const [_, chunkIssues] of chunksWithIssues){
        for (const chunkIssue of chunkIssues){
            if (deduplicationSet.has(chunkIssue.formatted)) continue;
            issues.push(chunkIssue);
            deduplicationSet.add(chunkIssue.formatted);
        }
    }
    sortIssues(issues);
    hooks.issues(issues);
}
function handleIssues(msg) {
    const key = resourceKey(msg.resource);
    let hasCriticalIssues = false;
    for (const issue of msg.issues){
        if (CRITICAL.includes(issue.severity)) {
            hasCriticalIssues = true;
        }
    }
    if (msg.issues.length > 0) {
        chunksWithIssues.set(key, msg.issues);
    } else if (chunksWithIssues.has(key)) {
        chunksWithIssues.delete(key);
    }
    emitIssues();
    return hasCriticalIssues;
}
const SEVERITY_ORDER = [
    'bug',
    'fatal',
    'error',
    'warning',
    'info',
    'log'
];
const CATEGORY_ORDER = [
    'parse',
    'resolve',
    'code generation',
    'rendering',
    'typescript',
    'other'
];
function sortIssues(issues) {
    issues.sort((a, b)=>{
        const first = compareByList(SEVERITY_ORDER, a.severity, b.severity);
        if (first !== 0) return first;
        return compareByList(CATEGORY_ORDER, a.category, b.category);
    });
}
const hooks = {
    beforeRefresh: ()=>{},
    refresh: ()=>{},
    buildOk: ()=>{},
    issues: (_issues)=>{}
};
function setHooks(newHooks) {
    Object.assign(hooks, newHooks);
}
function handleSocketMessage(msg) {
    sortIssues(msg.issues);
    handleIssues(msg);
    switch(msg.type){
        case 'issues':
            break;
        case 'partial':
            // aggregate updates
            aggregateUpdates(msg);
            break;
        default:
            // run single update
            const runHooks = chunkListsWithPendingUpdates.size === 0;
            if (runHooks) hooks.beforeRefresh();
            triggerUpdate(msg);
            if (runHooks) finalizeUpdate();
            break;
    }
}
function finalizeUpdate() {
    hooks.refresh();
    hooks.buildOk();
    // This is used by the Next.js integration test suite to notify it when HMR
    // updates have been completed.
    // TODO: Only run this in test environments (gate by `process.env.__NEXT_TEST_MODE`)
    if (globalThis.__NEXT_HMR_CB) {
        globalThis.__NEXT_HMR_CB();
        globalThis.__NEXT_HMR_CB = null;
    }
}
function subscribeToChunkUpdate(chunkListPath, sendMessage, callback) {
    return subscribeToUpdate({
        path: chunkListPath
    }, sendMessage, callback);
}
function subscribeToUpdate(resource, sendMessage, callback) {
    const key = resourceKey(resource);
    let callbackSet;
    const existingCallbackSet = updateCallbackSets.get(key);
    if (!existingCallbackSet) {
        callbackSet = {
            callbacks: new Set([
                callback
            ]),
            unsubscribe: subscribeToUpdates(sendMessage, resource)
        };
        updateCallbackSets.set(key, callbackSet);
    } else {
        existingCallbackSet.callbacks.add(callback);
        callbackSet = existingCallbackSet;
    }
    return ()=>{
        callbackSet.callbacks.delete(callback);
        if (callbackSet.callbacks.size === 0) {
            callbackSet.unsubscribe();
            updateCallbackSets.delete(key);
        }
    };
}
function triggerUpdate(msg) {
    const key = resourceKey(msg.resource);
    const callbackSet = updateCallbackSets.get(key);
    if (!callbackSet) {
        return;
    }
    for (const callback of callbackSet.callbacks){
        callback(msg);
    }
    if (msg.type === 'notFound') {
        // This indicates that the resource which we subscribed to either does not exist or
        // has been deleted. In either case, we should clear all update callbacks, so if a
        // new subscription is created for the same resource, it will send a new "subscribe"
        // message to the server.
        // No need to send an "unsubscribe" message to the server, it will have already
        // dropped the update stream before sending the "notFound" message.
        updateCallbackSets.delete(key);
    }
}
}),
"[project]/src/constants/publicAssets.js [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** URLs for files in /public (stable after folder moves). */ __turbopack_context__.s([
    "PROFILE_PHOTO",
    ()=>PROFILE_PHOTO,
    "RESUME_PDF",
    ()=>RESUME_PDF
]);
const PROFILE_PHOTO = '/images/profile-photo.png';
const RESUME_PDF = '/documents/Yi-An_Resume.pdf';
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/experiences.js [client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/featuredProjects.js [client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/ideaAtlasLayout.js [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Deterministic hash for small jitter (stable across renders). */ __turbopack_context__.s([
    "IDEA_ATLAS_CATEGORY_POS",
    ()=>IDEA_ATLAS_CATEGORY_POS,
    "computeGraphEdges",
    ()=>computeGraphEdges,
    "computeIdeaNodePositions",
    ()=>computeIdeaNodePositions,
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
        x: 12,
        y: 14
    },
    skills: {
        x: 88,
        y: 16
    },
    interests: {
        x: 14,
        y: 86
    },
    experiences: {
        x: 86,
        y: 84
    }
};
const QUADRANT_BOX = {
    projects: {
        xMin: 8,
        xMax: 40,
        yMin: 20,
        yMax: 46
    },
    skills: {
        xMin: 60,
        xMax: 92,
        yMin: 20,
        yMax: 46
    },
    interests: {
        xMin: 8,
        xMax: 40,
        yMin: 54,
        yMax: 80
    },
    experiences: {
        xMin: 60,
        xMax: 92,
        yMin: 54,
        yMax: 80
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
function computeIdeaNodePositions(brainNodes) {
    const byGroup = {
        projects: [],
        skills: [],
        interests: [],
        experiences: []
    };
    for (const id of Object.keys(brainNodes).sort()){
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/home/HomePage.js [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$publicAssets$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/constants/publicAssets.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experiences.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featuredProjects$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/featuredProjects.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ideaAtlasLayout.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
    _s();
    const HERO_HOLD_TARGET = 0.12;
    const landingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const touchStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [heroProgress, setHeroProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [heroHoldProgress, setHeroHoldProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [activeBrainCategory, setActiveBrainCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('projects');
    const [activeBrainNode, setActiveBrainNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('tasktrain');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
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
        }
    }["HomePage.useEffect"], [
        heroProgress
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            if (heroProgress < 1 && heroHoldProgress !== 0) {
                setHeroHoldProgress(0);
            }
        }
    }["HomePage.useEffect"], [
        heroProgress,
        heroHoldProgress
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            const stepProgress = {
                "HomePage.useEffect.stepProgress": (delta)=>{
                    setHeroProgress({
                        "HomePage.useEffect.stepProgress": (prev)=>{
                            const next = Math.max(0, Math.min(1, prev + delta));
                            return next;
                        }
                    }["HomePage.useEffect.stepProgress"]);
                }
            }["HomePage.useEffect.stepProgress"];
            const stepHold = {
                "HomePage.useEffect.stepHold": (delta)=>{
                    setHeroHoldProgress({
                        "HomePage.useEffect.stepHold": (prev)=>{
                            const next = Math.max(0, Math.min(HERO_HOLD_TARGET, prev + delta));
                            return next;
                        }
                    }["HomePage.useEffect.stepHold"]);
                }
            }["HomePage.useEffect.stepHold"];
            const shouldCaptureAtTop = {
                "HomePage.useEffect.shouldCaptureAtTop": (deltaY)=>{
                    const atTop = window.scrollY <= 0;
                    if (!atTop) return false;
                    if (deltaY > 0 && (heroProgress < 1 || heroHoldProgress < HERO_HOLD_TARGET)) return true; // fly in + hold before page moves down
                    if (deltaY < 0 && heroProgress > 0) return true; // fly out when back at top
                    return false;
                }
            }["HomePage.useEffect.shouldCaptureAtTop"];
            const onWheel = {
                "HomePage.useEffect.onWheel": (event)=>{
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
                }
            }["HomePage.useEffect.onWheel"];
            const onTouchStart = {
                "HomePage.useEffect.onTouchStart": (event)=>{
                    touchStartRef.current = event.touches[0].clientY;
                }
            }["HomePage.useEffect.onTouchStart"];
            const onTouchMove = {
                "HomePage.useEffect.onTouchMove": (event)=>{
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
                }
            }["HomePage.useEffect.onTouchMove"];
            const onKeyDown = {
                "HomePage.useEffect.onKeyDown": (event)=>{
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
                }
            }["HomePage.useEffect.onKeyDown"];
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
            return ({
                "HomePage.useEffect": ()=>{
                    window.removeEventListener('wheel', onWheel);
                    window.removeEventListener('touchstart', onTouchStart);
                    window.removeEventListener('touchmove', onTouchMove);
                    window.removeEventListener('keydown', onKeyDown);
                }
            })["HomePage.useEffect"];
        }
    }["HomePage.useEffect"], [
        heroProgress,
        heroHoldProgress,
        HERO_HOLD_TARGET
    ]);
    const marqueeHighlights = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].map((item)=>({
                kind: 'experience',
                item
            })),
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featuredProjects$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].map((item)=>({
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
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"][0].summary,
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
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"][1].summary,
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
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"][2].summary,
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
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"][3].summary,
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
            summary: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experiences$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"][4].summary,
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
    const categoryPositions = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["IDEA_ATLAS_CATEGORY_POS"];
    const ideaNodePositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["computeIdeaNodePositions"])(brainNodes);
    const graphEdges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["computeGraphEdges"])(brainNodes);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "App landing-root",
        ref: landingRef,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "landing-shell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "hero-scroll-stage",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "landing-hero",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "landing-badge",
                                children: "Portfolio"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 421,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "landing-name hero-fly-in",
                                children: "Yi-An (Kimi) Chu"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 422,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-title",
                                children: "Computer Science"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 423,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "landing-subtitle",
                                children: "I build reliable software and learning-focused products, with a strong interest in backend systems and practical user experience."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 424,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "landing-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                        className: "cta-link",
                                        href: "/experience",
                                        children: "Explore experience"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 429,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "cta-link secondary",
                                        href: "mailto:yian.chu@mail.utoronto.ca",
                                        children: "Contact me"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 432,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 428,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomePage.js",
                        lineNumber: 420,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 419,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "About Me"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 440,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "about-layout about-flat",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-image-wrap",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$publicAssets$2e$js__$5b$client$5d$__$28$ecmascript$29$__["PROFILE_PHOTO"],
                                        alt: "Yi-An (Kimi) Chu profile",
                                        className: "about-profile-image"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 443,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 442,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Hi! I am Yi-An (Kimi) Chu, a Computer Science student at the University of Toronto with a strong interest in backend systems, software fundamentals, and building practical tools that support learning and community."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 450,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "I enjoy translating ideas into clean, maintainable products, and I care about clear communication, thoughtful user experience, and reliable implementation."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 456,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 449,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 441,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 439,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Education"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 466,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "preview-card education-card flat-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "The University of Toronto"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 468,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "preview-meta",
                                    children: "BSc in Computer Science, Minor in Psychology"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 469,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Sep 2023 - Apr 2027 • Toronto, ON"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 470,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 467,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 465,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section brain-map-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "brain-map-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "brain-map-eyebrow",
                                    children: "Interactive Explorer"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 476,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "Idea Atlas"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 477,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 475,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "brain-map-intro-block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro-lead",
                                    children: "Projects, skills, experiences, and interests all connect—browse the map to see how."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 480,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro",
                                    children: "Click around to explore the ideas, tools, and work that shape how I build."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 484,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 479,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "idea-atlas-shell",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "idea-atlas-stage",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "idea-atlas-lines",
                                            viewBox: "0 0 100 100",
                                            preserveAspectRatio: "none",
                                            "aria-hidden": "true",
                                            children: [
                                                graphEdges.map(({ from, to })=>{
                                                    const a = ideaNodePositions[from];
                                                    const b = ideaNodePositions[to];
                                                    const touchesActive = activeBrainNode === from || activeBrainNode === to;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                        x1: a.x,
                                                        y1: a.y,
                                                        x2: b.x,
                                                        y2: b.y,
                                                        className: `atlas-line atlas-line-graph ${touchesActive ? 'is-related' : ''}`
                                                    }, `edge-${from}-${to}`, false, {
                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                        lineNumber: 504,
                                                        columnNumber: 21
                                                    }, this);
                                                }),
                                                brainCategories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                        x1: "50",
                                                        y1: "50",
                                                        x2: categoryPositions[category.id].x,
                                                        y2: categoryPositions[category.id].y,
                                                        className: `atlas-line ${activeBrainCategory === category.id ? 'is-active' : ''}`
                                                    }, category.id, false, {
                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                        lineNumber: 515,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 492,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "atlas-core-node",
                                            children: "Kimi"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 526,
                                            columnNumber: 15
                                        }, this),
                                        brainCategories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                                lineNumber: 529,
                                                columnNumber: 17
                                            }, this)),
                                        Object.keys(brainNodes).map((nodeId)=>{
                                            const pos = ideaNodePositions[nodeId];
                                            const inCategory = brainNodes[nodeId].group === activeBrainCategory;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                                lineNumber: 547,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 491,
                                    columnNumber: 13
                                }, this),
                                activeNodeData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "idea-atlas-popup",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-popup-main",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "brain-map-type",
                                                    children: activeNodeData.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 566,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "idea-atlas-popup-title",
                                                    children: activeNodeData.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 567,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "idea-atlas-summary",
                                                    children: activeNodeData.summary
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 568,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 565,
                                            columnNumber: 17
                                        }, this),
                                        connectionGroups.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-connections",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "brain-sidebar-label",
                                                    children: "Connected ideas"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 572,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "idea-atlas-connection-flow",
                                                    role: "navigation",
                                                    "aria-label": "Related ideas",
                                                    children: connectionGroups.map(({ group, label, items })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `idea-atlas-connection-cluster idea-atlas-cluster--${group}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "idea-atlas-cluster-label",
                                                                    children: label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                    lineNumber: 583,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    className: "idea-atlas-connection-branches",
                                                                    children: items.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                className: "idea-atlas-connection-node",
                                                                                onClick: ()=>handleBrainNode(c.id),
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "idea-atlas-connection-body",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "idea-atlas-connection-title",
                                                                                            children: c.label
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                                            lineNumber: 593,
                                                                                            columnNumber: 37
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "idea-atlas-connection-kind",
                                                                                            children: c.type
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                                            lineNumber: 596,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                                    lineNumber: 592,
                                                                                    columnNumber: 35
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/home/HomePage.js",
                                                                                lineNumber: 587,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, c.id, false, {
                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                            lineNumber: 586,
                                                                            columnNumber: 31
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                                    lineNumber: 584,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, group, true, {
                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                            lineNumber: 579,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 573,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 571,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 564,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 490,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 474,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Projects & experience"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 615,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "experience-marquee",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "experience-track",
                                children: [
                                    ...marqueeHighlights,
                                    ...marqueeHighlights
                                ].map((entry, index)=>entry.kind === 'experience' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "preview-card exp-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: entry.item.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 624,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "preview-meta",
                                                children: [
                                                    entry.item.organization,
                                                    " • ",
                                                    entry.item.period
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 625,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: entry.item.summary
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 628,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `exp-${entry.item.title}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 620,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "preview-card exp-card exp-card-project",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: entry.item.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 635,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "preview-meta",
                                                children: [
                                                    entry.item.detail,
                                                    " • Project"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 636,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: entry.item.blurb
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 639,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `proj-${entry.item.name}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 631,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 617,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 616,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "landing-actions section-actions",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "cta-link",
                                href: "/experience",
                                children: "More experiences"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 646,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 645,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 614,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomePage.js",
            lineNumber: 418,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomePage.js",
        lineNumber: 417,
        columnNumber: 5
    }, this);
}
_s(HomePage, "v1/X1uN/Va5M18/juSRN21KGgsY=");
_c = HomePage;
const __TURBOPACK__default__export__ = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/pages/index.js [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomeRoute
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomePage$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/HomePage.js [client] (ecmascript)");
;
;
;
function HomeRoute() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        children: "Yi-An(Kimi) Chu | Portfolio"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 8,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "Yi-An Chu personal portfolio website."
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meta", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomePage$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/pages/index.js",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_c = HomeRoute;
var _c;
__turbopack_context__.k.register(_c, "HomeRoute");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[next]/entry/page-loader.ts { PAGE => \"[project]/pages/index.js [client] (ecmascript)\" } [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const PAGE_PATH = "/";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/pages/index.js [client] (ecmascript)");
    }
]);
// @ts-expect-error module.hot exists
if ("TURBOPACK compile-time truthy", 1) {
    // @ts-expect-error module.hot exists
    module.hot.dispose(function() {
        window.__NEXT_P.push([
            PAGE_PATH
        ]);
    });
}
}),
"[hmr-entry]/hmr-entry.js { ENTRY => \"[project]/pages/index\" }", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/pages/index.js [client] (ecmascript)\" } [client] (ecmascript)");
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__0sjv9oh._.js.map