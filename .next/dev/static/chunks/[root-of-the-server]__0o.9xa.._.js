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
/** Wider bands pushed toward viewport corners so each quadrant has more room to spread. */ const QUADRANT_BOX = {
    projects: {
        xMin: 2,
        xMax: 44.5,
        yMin: 2,
        yMax: 46
    },
    skills: {
        xMin: 55.5,
        xMax: 98,
        yMin: 2,
        yMax: 46
    },
    interests: {
        xMin: 2,
        xMax: 44.5,
        yMin: 54,
        yMax: 98
    },
    experiences: {
        xMin: 55.5,
        xMax: 98,
        yMin: 54,
        yMax: 98
    }
};
function boxBounds(box, pad = 0.4) {
    return {
        xLo: box.xMin + pad,
        xHi: box.xMax - pad,
        yLo: box.yMin + pad,
        yHi: box.yMax - pad
    };
}
function repelOverlaps(positions, ids, minDist, iterations, box) {
    const { xLo, xHi, yLo, yHi } = boxBounds(box);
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
                    positions[a].x = clamp(pa.x - ux * push, xLo, xHi);
                    positions[a].y = clamp(pa.y - uy * push, yLo, yHi);
                    positions[b].x = clamp(pb.x + ux * push, xLo, xHi);
                    positions[b].y = clamp(pb.y + uy * push, yLo, yHi);
                }
            }
        }
    }
}
/** Keep idea nodes out of the corner where the category pill sits (avoids overlap). */ function repelFromPoint(positions, ids, px, py, clearRadius, box, iterations) {
    const { xLo, xHi, yLo, yHi } = boxBounds(box, 0.35);
    for(let iter = 0; iter < iterations; iter += 1){
        for (const id of ids){
            const p = positions[id];
            let dx = p.x - px;
            let dy = p.y - py;
            let dist = Math.hypot(dx, dy);
            if (dist < 0.08) {
                dx = 1;
                dy = 0.3;
                dist = 1;
            }
            if (dist < clearRadius) {
                const push = clearRadius - dist + 0.2;
                const ux = dx / dist;
                const uy = dy / dist;
                p.x = clamp(p.x + ux * push, xLo, xHi);
                p.y = clamp(p.y + uy * push, yLo, yHi);
            }
        }
    }
}
/** Clearance from map center so labels do not sit under the Kimi node. */ function repelFromCenter(positions, ids, brainNodes, clearRadius) {
    const cx = 50;
    const cy = 50;
    for(let iter = 0; iter < 16; iter += 1){
        for (const id of ids){
            const node = brainNodes[id];
            if (!node?.group) continue;
            const box = QUADRANT_BOX[node.group];
            if (!box) continue;
            const { xLo, xHi, yLo, yHi } = boxBounds(box, 0.35);
            const p = positions[id];
            let dx = p.x - cx;
            let dy = p.y - cy;
            let dist = Math.hypot(dx, dy);
            if (dist < 0.08) {
                dx = 1;
                dy = 0;
                dist = 1;
            }
            if (dist < clearRadius) {
                const push = clearRadius - dist + 0.15;
                const ux = dx / dist;
                const uy = dy / dist;
                p.x = clamp(p.x + ux * push, xLo, xHi);
                p.y = clamp(p.y + uy * push, yLo, yHi);
            }
        }
    }
}
function computeIdeaNodePositions(brainNodes, visibleIds, options = {}) {
    const graphZoom = typeof options.graphZoom === 'number' && options.graphZoom > 0.1 ? options.graphZoom : 1;
    const spreadFactor = 1 / graphZoom;
    /* Base spacing accounts for pill labels on a large stage; scales up when zoomed out. */ const minDist = 16.5 * spreadFactor;
    const repelIterations = Math.min(46, Math.round(20 + 12 * Math.max(0, spreadFactor - 1)));
    const anchorClear = 20 * spreadFactor;
    const centerClear = 29 * spreadFactor;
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
        /* Slightly fewer columns → larger grid cells so initial seed has more air. */ const cols = Math.max(1, Math.ceil(Math.sqrt(n * 0.78)));
        const rows = Math.ceil(n / cols);
        const cellW = (box.xMax - box.xMin) / (cols + 1);
        const cellH = (box.yMax - box.yMin) / (rows + 1);
        ids.forEach((id, i)=>{
            const col = i % cols;
            const row = Math.floor(i / cols);
            const jx = (hashString(id) % 5 - 2) * 0.28;
            const jy = (hashString(`${id}|y`) % 5 - 2) * 0.28;
            let x = box.xMin + cellW * (col + 1) + jx;
            let y = box.yMin + cellH * (row + 1) + jy;
            x = clamp(x, box.xMin + 1.5, box.xMax - 1.5);
            y = clamp(y, box.yMin + 1.5, box.yMax - 1.5);
            positions[id] = {
                x,
                y
            };
        });
        repelOverlaps(positions, ids, minDist, repelIterations, box);
        const anchor = IDEA_ATLAS_CATEGORY_POS[group];
        if (anchor) {
            repelFromPoint(positions, ids, anchor.x, anchor.y, anchorClear, box, 16);
        }
        ids.forEach((id)=>{
            positions[id].x = clamp(positions[id].x, box.xMin + 1, box.xMax - 1);
            positions[id].y = clamp(positions[id].y, box.yMin + 1, box.yMax - 1);
        });
    }
    const allIds = Object.keys(positions);
    repelFromCenter(positions, allIds, brainNodes, centerClear);
    for (const [group, box] of Object.entries(QUADRANT_BOX)){
        const ids = byGroup[group];
        if (!ids.length) continue;
        repelOverlaps(positions, ids, minDist, Math.ceil(repelIterations * 0.55), box);
        const anchor = IDEA_ATLAS_CATEGORY_POS[group];
        if (anchor) {
            repelFromPoint(positions, ids, anchor.x, anchor.y, anchorClear * 0.95, box, 10);
        }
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/home/UniversityCollegeIllustration.js [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
;
;
/**
 * University of Toronto — University College (west front), after the real façade:
 * tall crenellated tower, large arched portal with steps, biforate window above,
 * symmetric wings with arched fenestration, mansard-capped end pavilions, tree at right.
 */ function UniversityCollegeIllustration({ className }) {
    const ink = '#475569';
    const inkMid = '#64748b';
    const inkLight = '#94a3b8';
    const treeFill = 'rgba(34, 197, 94, 0.18)';
    const treeStroke = '#4a7c59';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 -46 420 182",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        focusable: "false",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 132 Q 120 134 210 132 Q 300 130 414 132",
                        stroke: inkLight,
                        strokeWidth: "0.5",
                        opacity: "0.75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: " M 14 132 L 406 132 L 406 48 L 398 36 L 384 26 L 368 22 L 352 22 L 338 28 L 322 42 L 302 48 L 278 50 L 250 48 L 250 -34 L 170 -34 L 170 48 L 162 44 L 142 48 L 118 50 L 96 46 L 82 38 L 68 26 L 52 22 L 38 28 L 22 44 L 14 52 Z ",
                        stroke: ink,
                        strokeWidth: "1.05",
                        fill: "rgba(148, 163, 184, 0.06)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 38 28 L 52 22 L 68 26 L 82 38",
                        stroke: inkMid,
                        strokeWidth: "0.5",
                        opacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 44 24 L 48 20 M 56 22 L 60 18 M 64 26 L 68 22",
                        stroke: inkLight,
                        strokeWidth: "0.35",
                        opacity: "0.7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 338 28 L 352 22 L 368 26 L 384 36",
                        stroke: inkMid,
                        strokeWidth: "0.5",
                        opacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 344 24 L 348 20 M 356 22 L 360 18 M 364 26 L 368 22",
                        stroke: inkLight,
                        strokeWidth: "0.35",
                        opacity: "0.7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: " M 174 -34 L 174 -39 M 182 -34 L 182 -40 M 190 -34 L 190 -39.5 M 198 -34 L 198 -40 M 206 -34 L 206 -39.5 M 214 -34 L 214 -40 M 222 -34 L 222 -39.5 M 230 -34 L 230 -40 M 238 -34 L 238 -39.5 M 246 -34 L 246 -40 ",
                        stroke: ink,
                        strokeWidth: "0.48"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 246 -34 L 252 -44 L 258 -34 M 252 -44 L 252 -38",
                        stroke: ink,
                        strokeWidth: "0.55"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        stroke: inkMid,
                        strokeWidth: "0.42",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 186 -8 Q 188 -14 190 -8 L 190 2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 208 -8 Q 210 -14 212 -8 L 212 2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 230 -8 Q 232 -14 234 -8 L 234 2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 182 42 Q 210 6 238 42",
                        stroke: ink,
                        strokeWidth: "0.62"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 192 38 Q 198 22 204 38 L 204 40 M 216 38 Q 222 22 228 38 L 228 40",
                        stroke: inkMid,
                        strokeWidth: "0.4",
                        opacity: "0.9"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 188 36 L 188 42 M 232 36 L 232 42",
                        stroke: inkLight,
                        strokeWidth: "0.3",
                        opacity: "0.65"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 188 132 L 188 78 Q 210 52 232 78 L 232 132",
                        stroke: ink,
                        strokeWidth: "0.95"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 194 132 L 194 84 Q 210 66 226 84 L 226 132",
                        stroke: inkMid,
                        strokeWidth: "0.45",
                        opacity: "0.88"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 153,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 200 132 L 200 90 Q 210 78 220 90 L 220 132",
                        stroke: inkLight,
                        strokeWidth: "0.34",
                        opacity: "0.72"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 176 128 L 244 128 M 180 124 L 240 124 M 184 120 L 236 120",
                        stroke: inkMid,
                        strokeWidth: "0.4",
                        opacity: "0.8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        stroke: inkMid,
                        strokeWidth: "0.38",
                        opacity: "0.88",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 28 96 Q 32 88 36 96 L 36 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 48 96 Q 52 88 56 96 L 56 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 68 96 Q 72 88 76 96 L 76 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 88 96 Q 92 88 96 96 L 96 122"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 108 94 Q 112 86 116 94 L 116 120"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 179,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 128 94 Q 132 86 136 94 L 136 118"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 148 92 Q 152 84 156 92 L 156 118"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        stroke: inkMid,
                        strokeWidth: "0.38",
                        opacity: "0.88",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 264 92 Q 268 84 272 92 L 272 118"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 284 94 Q 288 86 292 94 L 292 120"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 304 96 Q 308 88 312 96 L 312 122"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 188,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 324 96 Q 328 88 332 96 L 332 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 344 96 Q 348 88 352 96 L 352 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 190,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 364 96 Q 368 88 372 96 L 372 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 380 96 Q 384 88 388 96 L 388 124"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 20 112 Q 24 100 22 88 M 18 104 Q 26 96 24 84",
                        stroke: "#5b7a5e",
                        strokeWidth: "0.35",
                        opacity: "0.45"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                opacity: "0.9",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 322 132 L 328 78 L 334 132",
                        stroke: treeStroke,
                        strokeWidth: "0.95",
                        fill: "none"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 206,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: " M 328 82 C 298 72 286 58 298 44 C 308 32 330 30 352 40 C 378 52 384 72 366 88 C 348 100 336 96 328 82 Z ",
                        fill: treeFill,
                        stroke: treeStroke,
                        strokeWidth: "0.48"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M 302 56 Q 328 46 358 54 M 292 70 Q 328 62 372 70",
                        stroke: treeStroke,
                        strokeWidth: "0.32",
                        opacity: "0.5",
                        fill: "none"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                        cx: "330",
                        cy: "128",
                        rx: "42",
                        ry: "5",
                        fill: "rgba(148, 163, 184, 0.12)",
                        stroke: "none"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
                lineNumber: 205,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/UniversityCollegeIllustration.js",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = UniversityCollegeIllustration;
const __TURBOPACK__default__export__ = UniversityCollegeIllustration;
var _c;
__turbopack_context__.k.register(_c, "UniversityCollegeIllustration");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$UniversityCollegeIllustration$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/UniversityCollegeIllustration.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
const IDEA_ATLAS_GRAPH_ZOOM_KEY = 'idea-atlas-graph-zoom';
const IDEA_ATLAS_GRAPH_ZOOM_MIN = 0.62;
const IDEA_ATLAS_GRAPH_ZOOM_MAX = 1.12;
const IDEA_ATLAS_GRAPH_ZOOM_STEP = 0.02;
function HomePage() {
    _s();
    const HERO_HOLD_TARGET = 0.12;
    const landingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const touchStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [heroProgress, setHeroProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [heroHoldProgress, setHeroHoldProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [activeBrainCategory, setActiveBrainCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('projects');
    const [activeBrainNode, setActiveBrainNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('tasktrain');
    /* Default slightly below 100%: layout uses extra spacing (inverse of zoom) for a calmer map. */ const [atlasGraphZoom, setAtlasGraphZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0.9);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            try {
                const raw = window.localStorage.getItem(IDEA_ATLAS_GRAPH_ZOOM_KEY);
                if (raw == null) return;
                const n = Number.parseFloat(raw);
                if (Number.isFinite(n) && n >= IDEA_ATLAS_GRAPH_ZOOM_MIN && n <= IDEA_ATLAS_GRAPH_ZOOM_MAX) {
                    setAtlasGraphZoom(n);
                }
            } catch  {
            /* ignore */ }
        }
    }["HomePage.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            try {
                window.localStorage.setItem(IDEA_ATLAS_GRAPH_ZOOM_KEY, String(atlasGraphZoom));
            } catch  {
            /* ignore */ }
        }
    }["HomePage.useEffect"], [
        atlasGraphZoom
    ]);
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
            summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    "Team paddling that rewards timing, endurance, and trust—community and coordination beyond the keyboard. I train with",
                    ' ',
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://dragonboat.skule.ca/home/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "idea-atlas-inline-link",
                        children: "Iron Dragons (dragonboat.skule.ca)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomePage.js",
                        lineNumber: 365,
                        columnNumber: 11
                    }, this),
                    ", U of T Engineering’s co-ed dragon boat team."
                ]
            }, void 0, true),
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
    const visibleBrainNodeIds = new Set();
    brainCategories.forEach((cat)=>{
        cat.nodes.forEach((id)=>{
            if (brainNodes[id]) visibleBrainNodeIds.add(id);
        });
    });
    const categoryPositions = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["IDEA_ATLAS_CATEGORY_POS"];
    const ideaNodePositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["computeIdeaNodePositions"])(brainNodes, visibleBrainNodeIds, {
        graphZoom: atlasGraphZoom
    });
    const graphEdges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["filterEdgesToVisible"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ideaAtlasLayout$2e$js__$5b$client$5d$__$28$ecmascript$29$__["computeGraphEdges"])(brainNodes), visibleBrainNodeIds);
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
                                lineNumber: 508,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "landing-name hero-fly-in",
                                children: "Yi-An (Kimi) Chu"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 509,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hero-title",
                                children: "Computer Science"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 510,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "landing-subtitle",
                                children: "I build reliable software and learning-focused products, with a strong interest in backend systems and practical user experience."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 511,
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
                                        lineNumber: 516,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "cta-link secondary",
                                        href: "mailto:yian.chu@mail.utoronto.ca",
                                        children: "Contact me"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 519,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 515,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomePage.js",
                        lineNumber: 507,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 506,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "About Me"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 527,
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
                                        lineNumber: 530,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 529,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Hi! I am Yi-An (Kimi) Chu, a Computer Science student at the University of Toronto with a strong interest in backend systems, software fundamentals, and building practical tools that support learning and community."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 537,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "I enjoy translating ideas into clean, maintainable products, and I care about clear communication, thoughtful user experience, and reliable implementation."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 543,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 536,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 528,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 526,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section education-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "education-section-title",
                            children: "Education"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 553,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "education-split",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "education-accent",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "education-accent-line",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 556,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$UniversityCollegeIllustration$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                            className: "education-building-svg"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 557,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 555,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "education-body",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "education-institution",
                                            children: "The University of Toronto"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 560,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "education-degree",
                                            children: "BSc in Computer Science"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 561,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "education-minor",
                                            children: "Minor in Psychology"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 562,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "education-meta",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Sep 2023 – Apr 2027"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 564,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "education-meta-sep",
                                                    children: "·"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 565,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Toronto, ON"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 566,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 563,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 559,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 554,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 552,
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
                                    lineNumber: 574,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "Idea Atlas"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 575,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 573,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "brain-map-intro-block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro-lead",
                                    children: "Every project, skill, interest, and role on the map at once—tap a category to emphasize that area. Lines show how ideas connect."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 578,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "brain-map-intro",
                                    children: "Details open in the side panel—keep exploring the map and jump to related ideas without closing anything."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 582,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 577,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "idea-atlas-toolbar",
                            role: "group",
                            "aria-label": "Idea Atlas display options",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "idea-atlas-toolbar-label",
                                    htmlFor: "idea-atlas-graph-zoom",
                                    children: "Graph size"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 593,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    id: "idea-atlas-graph-zoom",
                                    className: "idea-atlas-graph-zoom-range",
                                    type: "range",
                                    min: IDEA_ATLAS_GRAPH_ZOOM_MIN,
                                    max: IDEA_ATLAS_GRAPH_ZOOM_MAX,
                                    step: IDEA_ATLAS_GRAPH_ZOOM_STEP,
                                    value: atlasGraphZoom,
                                    onChange: (e)=>setAtlasGraphZoom(Number(e.target.value))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 596,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "idea-atlas-toolbar-hint",
                                    "aria-hidden": "true",
                                    children: [
                                        Math.round(atlasGraphZoom * 100),
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 606,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 588,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "idea-atlas-shell",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "idea-atlas-stage",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "idea-atlas-zoom-layer",
                                        style: {
                                            '--atlas-graph-zoom': atlasGraphZoom
                                        },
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
                                                            lineNumber: 629,
                                                            columnNumber: 23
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
                                                            lineNumber: 640,
                                                            columnNumber: 21
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 617,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "atlas-core-node",
                                                children: "Kimi"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 651,
                                                columnNumber: 17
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
                                                    lineNumber: 654,
                                                    columnNumber: 19
                                                }, this)),
                                            Array.from(visibleBrainNodeIds).sort().map((nodeId)=>{
                                                const pos = ideaNodePositions[nodeId];
                                                if (!pos) return null;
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
                                                    lineNumber: 675,
                                                    columnNumber: 23
                                                }, this);
                                            })
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 613,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 612,
                                    columnNumber: 13
                                }, this),
                                activeNodeData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                    className: "idea-atlas-side-panel",
                                    "aria-label": "Selected idea details",
                                    "aria-live": "polite",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-popup-main",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "brain-map-type",
                                                    children: activeNodeData.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 699,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "idea-atlas-popup-title",
                                                    id: "idea-atlas-detail-title",
                                                    children: activeNodeData.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 700,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "idea-atlas-summary",
                                                    children: activeNodeData.summary
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomePage.js",
                                                    lineNumber: 706,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 698,
                                            columnNumber: 17
                                        }, this),
                                        connectionGroups.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "idea-atlas-connections",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                                                lineNumber: 720,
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
                                                                                        lineNumber: 730,
                                                                                        columnNumber: 37
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "idea-atlas-connection-kind",
                                                                                        children: c.type
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                                                        lineNumber: 733,
                                                                                        columnNumber: 37
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/home/HomePage.js",
                                                                                lineNumber: 729,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/home/HomePage.js",
                                                                            lineNumber: 724,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    }, c.id, false, {
                                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                                        lineNumber: 723,
                                                                        columnNumber: 31
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/home/HomePage.js",
                                                                lineNumber: 721,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, group, true, {
                                                        fileName: "[project]/src/components/home/HomePage.js",
                                                        lineNumber: 716,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 710,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomePage.js",
                                            lineNumber: 709,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomePage.js",
                                    lineNumber: 693,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 611,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 572,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "landing-section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Projects & experience"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 752,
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
                                                lineNumber: 761,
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
                                                lineNumber: 762,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: entry.item.summary
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 765,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `exp-${entry.item.title}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 757,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "preview-card exp-card exp-card-project",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: entry.item.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 772,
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
                                                lineNumber: 773,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: entry.item.blurb
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomePage.js",
                                                lineNumber: 776,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `proj-${entry.item.name}-${index}`, true, {
                                        fileName: "[project]/src/components/home/HomePage.js",
                                        lineNumber: 768,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomePage.js",
                                lineNumber: 754,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 753,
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
                                lineNumber: 783,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomePage.js",
                            lineNumber: 782,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomePage.js",
                    lineNumber: 751,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomePage.js",
            lineNumber: 505,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomePage.js",
        lineNumber: 504,
        columnNumber: 5
    }, this);
}
_s(HomePage, "Z5LDCwQKrp+LoWGH71ltAlJePXk=");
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0o.9xa.._.js.map