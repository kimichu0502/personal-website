import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { PROFILE_PHOTO } from '../../constants/publicAssets';
import experiences from '../../data/experiences';
import featuredProjects from '../../data/featuredProjects';
import {
  IDEA_ATLAS_CATEGORY_POS,
  computeGraphEdges,
  computeIdeaNodePositions,
  filterEdgesToVisible,
} from '../../lib/ideaAtlasLayout';
import UniversityCollegeIllustration from './UniversityCollegeIllustration';

const IDEA_ATLAS_GROUP_ORDER = { projects: 0, skills: 1, interests: 2, experiences: 3 };
const IDEA_ATLAS_GROUP_LABELS = {
  projects: 'Projects',
  skills: 'Skills & tools',
  interests: 'Interests',
  experiences: 'Roles & experience',
};

const IDEA_ATLAS_GRAPH_ZOOM_KEY = 'idea-atlas-graph-zoom';
const IDEA_ATLAS_GRAPH_ZOOM_MIN = 0.62;
const IDEA_ATLAS_GRAPH_ZOOM_MAX = 1.12;
const IDEA_ATLAS_GRAPH_ZOOM_STEP = 0.02;

const ABOUT_DEFAULT_PARAS = [
  'Hi! I am Yi-An (Kimi) Chu, a Computer Science student at the University of Toronto with a strong interest in backend systems, software fundamentals, and building practical tools that support learning and community.',
  'I enjoy translating ideas into clean, maintainable products, and I care about clear communication, thoughtful user experience, and reliable implementation.',
];
const PROFILE_FLIP_PHOTO_SRC = '/images/Alice/IMG_9186.jpeg';

function HomePage() {
  const router = useRouter();
  const PROFILE_COIN_DOUBLE_TAP_MS = 320;
  const HERO_HOLD_TARGET = 0.12;
  const landingRef = useRef(null);
  const touchStartRef = useRef(null);
  const aboutSectionRef = useRef(null);
  const flipNavigateTimeoutRef = useRef(null);
  const coinInnerRef = useRef(null);
  const coinAngleRef = useRef(0);
  const isFlipTransitioningRef = useRef(false);
  const lastCoinTapTsRef = useRef(0);
  const [heroProgress, setHeroProgress] = useState(0);
  const [heroHoldProgress, setHeroHoldProgress] = useState(0);
  const [activeBrainCategory, setActiveBrainCategory] = useState('projects');
  const [activeBrainNode, setActiveBrainNode] = useState('tasktrain');
  /* Default slightly below 100%: layout uses extra spacing (inverse of zoom) for a calmer map. */
  const [atlasGraphZoom, setAtlasGraphZoom] = useState(0.9);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(IDEA_ATLAS_GRAPH_ZOOM_KEY);
      if (raw == null) return;
      const n = Number.parseFloat(raw);
      if (
        Number.isFinite(n) &&
        n >= IDEA_ATLAS_GRAPH_ZOOM_MIN &&
        n <= IDEA_ATLAS_GRAPH_ZOOM_MAX
      ) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAtlasGraphZoom(n);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(IDEA_ATLAS_GRAPH_ZOOM_KEY, String(atlasGraphZoom));
    } catch {
      /* ignore */
    }
  }, [atlasGraphZoom]);

  useEffect(
    () => () => {
      if (flipNavigateTimeoutRef.current) {
        window.clearTimeout(flipNavigateTimeoutRef.current);
      }
    },
    []
  );

  useEffect(() => {
    router.prefetch('/alice-bd');
  }, [router]);

  useEffect(() => {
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
  }, [heroProgress]);

  useEffect(() => {
    const stepProgress = (delta) => {
      setHeroProgress((prev) => {
        const next = Math.max(0, Math.min(1, prev + delta));
        if (next < 1) {
          setHeroHoldProgress(0);
        }
        return next;
      });
    };

    const stepHold = (delta) => {
      setHeroHoldProgress((prev) => {
        const next = Math.max(0, Math.min(HERO_HOLD_TARGET, prev + delta));
        return next;
      });
    };

    const shouldCaptureAtTop = (deltaY) => {
      const atTop = window.scrollY <= 0;
      if (!atTop) return false;

      if (deltaY > 0 && (heroProgress < 1 || heroHoldProgress < HERO_HOLD_TARGET)) return true; // fly in + hold before page moves down
      if (deltaY < 0 && heroProgress > 0) return true; // fly out when back at top
      return false;
    };

    const onWheel = (event) => {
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

    const onTouchStart = (event) => {
      touchStartRef.current = event.touches[0].clientY;
    };

    const onTouchMove = (event) => {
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

    const onKeyDown = (event) => {
      if (window.scrollY > 0) return;

      if (['ArrowDown', 'PageDown', ' ', 'Spacebar'].includes(event.key)) {
        event.preventDefault();
        if (heroProgress < 1) {
          stepProgress(0.055);
        } else if (heroHoldProgress < HERO_HOLD_TARGET) {
          stepHold(0.03);
        }
      }

      if (['ArrowUp', 'PageUp'].includes(event.key) && heroProgress > 0) {
        event.preventDefault();
        stepProgress(-0.055);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [heroProgress, heroHoldProgress, HERO_HOLD_TARGET]);

  const marqueeHighlights = [
    ...experiences.map((item) => ({ kind: 'experience', item })),
    ...featuredProjects.map((item) => ({ kind: 'project', item })),
  ];

  const brainCategories = [
    {
      id: 'projects',
      label: 'Projects',
      primaryNodes: ['tasktrain', 'personal-website', 'pitch-it-perfect'],
      nodes: ['tasktrain', 'pitch-it-perfect', 'soul-sync', 'personal-website', 'qlouni'],
    },
    {
      id: 'skills',
      label: 'Skills',
      primaryNodes: ['graphql', 'react', 'flask', 'mongodb'],
      nodes: [
        'react',
        'nextjs',
        'graphql',
        'mongodb',
        'flask',
        'java',
        'data-modeling',
        'api-design',
        'debugging',
      ],
    },
    {
      id: 'interests',
      label: 'Interests',
      primaryNodes: ['backend-systems', 'learning-tools', 'community'],
      nodes: [
        'dragon-boating',
        'softball',
        'eating-out',
        'backend-systems',
        'learning-tools',
        'software-fundamentals',
        'community',
        'system-design',
      ],
    },
    {
      id: 'experiences',
      label: 'Experiences',
      primaryNodes: ['mat135', 'commons', 'camp'],
      nodes: ['mat135', 'commons', 'camp', 'writer', 'tutor'],
    },
  ];

  const brainNodes = {
    tasktrain: {
      label: 'TaskTrain',
      type: 'Project',
      group: 'projects',
      summary: 'A scalable full-stack build where I worked across Angular UI, GraphQL services, auth, and MongoDB-backed data flows.',
      connections: ['graphql', 'mongodb', 'system-design', 'debugging', 'backend-systems'],
    },
    'pitch-it-perfect': {
      label: 'Pitch It Perfect',
      type: 'Project',
      group: 'projects',
      summary: 'A speech-feedback app that combined frontend interaction, Flask services, and NLP-powered analysis.',
      connections: ['react', 'nextjs', 'flask', 'learning-tools', 'api-design'],
    },
    'soul-sync': {
      label: 'Soul Sync',
      type: 'Project',
      group: 'projects',
      summary: 'A collaborative project focused on matching logic, Java backend thinking, and clean architecture decisions.',
      connections: ['java', 'mongodb', 'software-fundamentals', 'data-modeling'],
    },
    'personal-website': {
      label: 'Personal Website',
      type: 'Project',
      group: 'projects',
      summary: 'An interactive portfolio where I explore storytelling, UI motion, and how to present technical work clearly.',
      connections: ['react', 'nextjs', 'community', 'system-design'],
    },
    qlouni: {
      label: 'QloUni',
      type: 'Project',
      group: 'projects',
      summary: 'A project blending Flask, external APIs, and image understanding into a practical recommendation experience.',
      connections: ['flask', 'api-design', 'learning-tools'],
    },
    react: {
      label: 'React',
      type: 'Skill',
      group: 'skills',
      summary: 'I use React to build interactive interfaces that make technical ideas easier to explore.',
      connections: ['pitch-it-perfect', 'personal-website'],
    },
    nextjs: {
      label: 'Next.js',
      type: 'Skill',
      group: 'skills',
      summary: 'Next.js helps me structure full-stack web apps with clear routing and polished delivery.',
      connections: ['pitch-it-perfect', 'personal-website'],
    },
    graphql: {
      label: 'GraphQL',
      type: 'Skill',
      group: 'skills',
      summary: 'I like GraphQL for modeling connected app data and building flexible frontend-backend communication.',
      connections: ['tasktrain', 'backend-systems'],
    },
    mongodb: {
      label: 'MongoDB',
      type: 'Skill',
      group: 'skills',
      summary: 'MongoDB shows up whenever I am thinking about data structure, retrieval patterns, and application flexibility.',
      connections: ['tasktrain', 'soul-sync', 'data-modeling'],
    },
    flask: {
      label: 'Flask',
      type: 'Skill',
      group: 'skills',
      summary: 'Flask is one of my go-to tools for lightweight backend services and experimentation.',
      connections: ['pitch-it-perfect', 'qlouni', 'backend-systems'],
    },
    java: {
      label: 'Java',
      type: 'Skill',
      group: 'skills',
      summary: 'Java connects strongly to my interest in software structure, clarity, and maintainable logic.',
      connections: ['soul-sync', 'software-fundamentals'],
    },
    'data-modeling': {
      label: 'Data Modeling',
      type: 'Skill',
      group: 'skills',
      summary: 'I enjoy the thinking process behind how information should be represented and connected.',
      connections: ['tasktrain', 'soul-sync', 'mongodb'],
    },
    'api-design': {
      label: 'API Design',
      type: 'Skill',
      group: 'skills',
      summary: 'Designing good interfaces between systems is one of the backend problems I enjoy most.',
      connections: ['pitch-it-perfect', 'qlouni', 'backend-systems'],
    },
    'backend-systems': {
      label: 'Backend Systems',
      type: 'Interest',
      group: 'interests',
      summary: 'I am especially drawn to the logic behind services, data flow, system structure, and reliability.',
      connections: ['tasktrain', 'graphql', 'flask', 'api-design'],
    },
    'learning-tools': {
      label: 'Learning Tools',
      type: 'Interest',
      group: 'interests',
      summary: 'I like building things that help people understand, practice, and improve more clearly.',
      connections: ['pitch-it-perfect', 'qlouni', 'mat135'],
    },
    'software-fundamentals': {
      label: 'Software Fundamentals',
      type: 'Interest',
      group: 'interests',
      summary: 'I care about writing systems with clean logic, maintainable structure, and strong foundations.',
      connections: ['soul-sync', 'java', 'system-design'],
    },
    community: {
      label: 'Community',
      type: 'Interest',
      group: 'interests',
      summary: 'A lot of my work is motivated by helping people access information, support, and better experiences.',
      connections: ['commons', 'writer', 'camp', 'personal-website', 'dragon-boating', 'softball', 'eating-out'],
    },
    'dragon-boating': {
      label: 'Dragon boating',
      type: 'Interest',
      group: 'interests',
      summary: (
        <>
          Team paddling that rewards timing, endurance, and trust—community and coordination beyond
          the keyboard. I train with{' '}
          <a
            href="https://dragonboat.skule.ca/home/"
            target="_blank"
            rel="noopener noreferrer"
            className="idea-atlas-inline-link"
          >
            Iron Dragons (dragonboat.skule.ca)
          </a>
          , U of T Engineering’s co-ed dragon boat team.
        </>
      ),
      connections: ['community', 'camp', 'commons'],
    },
    softball: {
      label: 'Softball',
      type: 'Interest',
      group: 'interests',
      summary: 'Recreational team sport: communication, strategy, and showing up for teammates.',
      connections: ['community', 'camp', 'mat135'],
    },
    'eating-out': {
      label: 'Eating out',
      type: 'Interest',
      group: 'interests',
      summary: 'Trying food spots around the city with friends—social time and stories away from the screen.',
      connections: ['community', 'writer', 'personal-website'],
    },
    'system-design': {
      label: 'System Design',
      type: 'Interest',
      group: 'interests',
      summary: 'I like understanding how all the parts of a product fit together, not just isolated features.',
      connections: ['tasktrain', 'personal-website', 'software-fundamentals'],
    },
    mat135: {
      label: 'MAT135 Teaching Assistant',
      type: 'Experience',
      group: 'experiences',
      summary: experiences[0].summary,
      connections: ['learning-tools', 'community', 'softball'],
    },
    commons: {
      label: 'Sidney Smith Commons Assistant',
      type: 'Experience',
      group: 'experiences',
      summary: experiences[1].summary,
      connections: ['community', 'api-design', 'dragon-boating'],
    },
    camp: {
      label: 'Summer Camp Counselor',
      type: 'Experience',
      group: 'experiences',
      summary: experiences[2].summary,
      connections: ['community', 'learning-tools', 'dragon-boating', 'softball'],
    },
    writer: {
      label: 'Writer',
      type: 'Experience',
      group: 'experiences',
      summary: experiences[3].summary,
      connections: ['community', 'software-fundamentals', 'eating-out'],
    },
    tutor: {
      label: 'Mathematics Tutor',
      type: 'Experience',
      group: 'experiences',
      summary: experiences[4].summary,
      connections: ['learning-tools', 'community'],
    },
    debugging: {
      label: 'Debugging',
      type: 'Concept',
      group: 'skills',
      summary: 'I enjoy tracing complex logic and turning messy flows into understandable systems.',
      connections: ['tasktrain', 'mat135'],
    },
  };

  const activeNodeData = brainNodes[activeBrainNode];

  const resolvedConnections = activeNodeData
    ? (() => {
        const idSet = new Set(activeNodeData.connections || []);
        for (const [id, node] of Object.entries(brainNodes)) {
          if (id === activeBrainNode) continue;
          if (node.connections?.includes(activeBrainNode)) idSet.add(id);
        }
        return [...idSet]
          .filter((id) => brainNodes[id]?.label)
          .map((id) => ({ id, ...brainNodes[id] }))
          .sort((a, b) => {
            const ga = IDEA_ATLAS_GROUP_ORDER[a.group] ?? 9;
            const gb = IDEA_ATLAS_GROUP_ORDER[b.group] ?? 9;
            if (ga !== gb) return ga - gb;
            return a.label.localeCompare(b.label);
          });
      })()
    : [];

  const connectionGroups = ['projects', 'skills', 'interests', 'experiences']
    .map((group) => ({
      group,
      label: IDEA_ATLAS_GROUP_LABELS[group],
      items: resolvedConnections.filter((c) => c.group === group),
    }))
    .filter((g) => g.items.length > 0);

  const visibleBrainNodeIds = new Set();
  brainCategories.forEach((cat) => {
    cat.nodes.forEach((id) => {
      if (brainNodes[id]) visibleBrainNodeIds.add(id);
    });
  });

  const categoryPositions = IDEA_ATLAS_CATEGORY_POS;
  const ideaNodePositions = computeIdeaNodePositions(brainNodes, visibleBrainNodeIds, {
    graphZoom: atlasGraphZoom,
  });
  const graphEdges = filterEdgesToVisible(
    computeGraphEdges(brainNodes),
    visibleBrainNodeIds
  );

  const triggerProfileCoinSecret = () => {
    if (isFlipTransitioningRef.current) return;
    isFlipTransitioningRef.current = true;
    if (coinInnerRef.current) {
      coinAngleRef.current += 900;
      coinInnerRef.current.style.transform = `rotateY(${coinAngleRef.current}deg)`;
    }
    aboutSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    if (flipNavigateTimeoutRef.current) {
      window.clearTimeout(flipNavigateTimeoutRef.current);
    }
    flipNavigateTimeoutRef.current = window.setTimeout(() => {
      router.push('/alice-bd');
    }, 900);
  };

  const handleProfileCoinClick = (event) => {
    if (event.detail < 2) return;
    triggerProfileCoinSecret();
  };

  const handleProfileCoinPointerUp = (event) => {
    if (event.pointerType !== 'touch') return;
    const now = Date.now();
    if (now - lastCoinTapTsRef.current <= PROFILE_COIN_DOUBLE_TAP_MS) {
      lastCoinTapTsRef.current = 0;
      triggerProfileCoinSecret();
      return;
    }
    lastCoinTapTsRef.current = now;
  };

  const handleBrainCategory = (categoryId) => {
    const category = brainCategories.find((item) => item.id === categoryId);
    setActiveBrainCategory(categoryId);
    if (category?.nodes?.[0]) {
      setActiveBrainNode(category.nodes[0]);
    }
  };

  const handleBrainNode = (nodeId) => {
    const node = brainNodes[nodeId];
    if (!node) return;
    setActiveBrainNode(nodeId);
    setActiveBrainCategory(node.group);
  };

  return (
    <div className="App landing-root" ref={landingRef}>
      <div className="landing-shell">
        <section className="hero-scroll-stage">
          <header className="landing-hero">
            <p className="landing-badge">Portfolio</p>
            <h1 className="landing-name hero-fly-in">Yi-An (Kimi) Chu</h1>
            <p className="hero-title">Computer Science</p>
            <p className="landing-subtitle">
              I build reliable software and learning-focused products, with a
              strong interest in backend systems and practical user experience.
            </p>
            <div className="landing-actions">
              <Link className="cta-link" href="/experience">
                Explore experience
              </Link>
              <a className="cta-link secondary" href="mailto:yian.chu@mail.utoronto.ca">
                Contact me
              </a>
            </div>
          </header>
        </section>

        <section className="landing-section" ref={aboutSectionRef}>
          <h2>About Me</h2>
          <div className="about-layout about-flat">
            <div className="about-image-wrap">
              <button
                type="button"
                className="about-profile-coin"
                onClick={handleProfileCoinClick}
                onPointerUp={handleProfileCoinPointerUp}
                aria-label="Flip profile photo"
              >
                <span
                  className="about-profile-coin-inner"
                  ref={coinInnerRef}
                >
                  <span className="about-profile-face about-profile-face-front">
                    <Image
                      src={PROFILE_PHOTO}
                      alt="Yi-An (Kimi) Chu profile"
                      width={112}
                      height={112}
                      className="about-profile-image"
                    />
                  </span>
                  <span className="about-profile-face about-profile-face-back">
                    <Image
                      src={PROFILE_FLIP_PHOTO_SRC}
                      alt="Yi-An (Kimi) Chu alternate profile"
                      width={112}
                      height={112}
                      className="about-profile-image"
                    />
                  </span>
                </span>
              </button>
            </div>
            <div className="about-copy">
              <p>
                {ABOUT_DEFAULT_PARAS[0]}
              </p>
              <p>
                {ABOUT_DEFAULT_PARAS[1]}
              </p>
            </div>
          </div>
        </section>

        <section className="landing-section education-section">
          <h2 className="education-section-title">Education</h2>
          <div className="education-split">
            <div className="education-accent">
              <span className="education-accent-line" aria-hidden="true" />
              <UniversityCollegeIllustration className="education-building-svg" />
            </div>
            <div className="education-body">
              <h3 className="education-institution">The University of Toronto</h3>
              <p className="education-degree">BSc in Computer Science</p>
              <p className="education-minor">Minor in Psychology</p>
              <p className="education-meta">
                <span>Sep 2023 – Apr 2027</span>
                <span className="education-meta-sep">·</span>
                <span>Toronto, ON</span>
              </p>
            </div>
          </div>
        </section>

        <section className="landing-section brain-map-section">
          <div className="brain-map-header">
            <p className="brain-map-eyebrow">Interactive Explorer</p>
            <h2>Idea Atlas</h2>
          </div>
          <div className="brain-map-intro-block">
            <p className="brain-map-intro-lead">
              Every project, skill, interest, and role on the map at once—tap a
              category to emphasize that area. Lines show how ideas connect.
            </p>
            <p className="brain-map-intro">
              Details open in the side panel—keep exploring the map and jump to
              related ideas without closing anything.
            </p>
          </div>

          <div
            className="idea-atlas-toolbar"
            role="group"
            aria-label="Idea Atlas display options"
          >
            <label className="idea-atlas-toolbar-label" htmlFor="idea-atlas-graph-zoom">
              Graph size
            </label>
            <input
              id="idea-atlas-graph-zoom"
              className="idea-atlas-graph-zoom-range"
              type="range"
              min={IDEA_ATLAS_GRAPH_ZOOM_MIN}
              max={IDEA_ATLAS_GRAPH_ZOOM_MAX}
              step={IDEA_ATLAS_GRAPH_ZOOM_STEP}
              value={atlasGraphZoom}
              onChange={(e) => setAtlasGraphZoom(Number(e.target.value))}
            />
            <span className="idea-atlas-toolbar-hint" aria-hidden="true">
              {Math.round(atlasGraphZoom * 100)}%
            </span>
          </div>

          <div className="idea-atlas-shell">
            <div className="idea-atlas-stage">
              <div
                className="idea-atlas-zoom-layer"
                style={{ '--atlas-graph-zoom': atlasGraphZoom }}
              >
                <svg
                  className="idea-atlas-lines"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {graphEdges.map(({ from, to }) => {
                    const a = ideaNodePositions[from];
                    const b = ideaNodePositions[to];
                    const touchesActive =
                      activeBrainNode === from || activeBrainNode === to;
                    return (
                      <line
                        key={`edge-${from}-${to}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        className={`atlas-line atlas-line-graph ${touchesActive ? 'is-related' : ''}`}
                      />
                    );
                  })}
                  {brainCategories.map((category) => (
                    <line
                      key={category.id}
                      x1="50"
                      y1="50"
                      x2={categoryPositions[category.id].x}
                      y2={categoryPositions[category.id].y}
                      className={`atlas-line ${activeBrainCategory === category.id ? 'is-active' : ''}`}
                    />
                  ))}
                </svg>

                <div className="atlas-core-node">Kimi</div>

                {brainCategories.map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    className={`atlas-node atlas-category-node ${activeBrainCategory === category.id ? 'is-active' : ''}`}
                    style={{
                      left: `${categoryPositions[category.id].x}%`,
                      top: `${categoryPositions[category.id].y}%`,
                    }}
                    onClick={() => handleBrainCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}

                {Array.from(visibleBrainNodeIds)
                  .sort()
                  .map((nodeId) => {
                    const pos = ideaNodePositions[nodeId];
                    if (!pos) return null;
                    const inCategory = brainNodes[nodeId].group === activeBrainCategory;
                    return (
                      <button
                        type="button"
                        key={nodeId}
                        className={`atlas-node atlas-child-node ${activeBrainNode === nodeId ? 'is-active' : ''} ${inCategory ? 'is-in-focus-group' : ''}`}
                        style={{
                          left: `${pos.x}%`,
                          top: `${pos.y}%`,
                        }}
                        onClick={() => handleBrainNode(nodeId)}
                      >
                        {brainNodes[nodeId].label}
                      </button>
                    );
                  })}
              </div>
            </div>

            {activeNodeData && (
              <aside
                className="idea-atlas-side-panel"
                aria-label="Selected idea details"
                aria-live="polite"
              >
                <div className="idea-atlas-popup-main">
                  <p className="brain-map-type">{activeNodeData.type}</p>
                  <h3
                    className="idea-atlas-popup-title"
                    id="idea-atlas-detail-title"
                  >
                    {activeNodeData.label}
                  </h3>
                  <p className="idea-atlas-summary">{activeNodeData.summary}</p>
                </div>
                {connectionGroups.length > 0 && (
                  <div className="idea-atlas-connections">
                    <div
                      className="idea-atlas-connection-flow"
                      role="navigation"
                      aria-label="Related ideas"
                    >
                      {connectionGroups.map(({ group, label, items }) => (
                        <div
                          key={group}
                          className={`idea-atlas-connection-cluster idea-atlas-cluster--${group}`}
                        >
                          <p className="idea-atlas-cluster-label">{label}</p>
                          <ul className="idea-atlas-connection-branches">
                            {items.map((c) => (
                              <li key={c.id}>
                                <button
                                  type="button"
                                  className="idea-atlas-connection-node"
                                  onClick={() => handleBrainNode(c.id)}
                                >
                                  <span className="idea-atlas-connection-body">
                                    <span className="idea-atlas-connection-title">
                                      {c.label}
                                    </span>
                                    <span className="idea-atlas-connection-kind">
                                      {c.type}
                                    </span>
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            )}
          </div>
        </section>

        <section className="landing-section">
          <h2>Projects & experience</h2>
          <div className="experience-marquee">
            <div className="experience-track">
              {[...marqueeHighlights, ...marqueeHighlights].map((entry, index) =>
                entry.kind === 'experience' ? (
                  <article
                    key={`exp-${entry.item.title}-${index}`}
                    className="preview-card exp-card"
                  >
                    <h3>{entry.item.title}</h3>
                    <p className="preview-meta">
                      {entry.item.organization} • {entry.item.period}
                    </p>
                    <p>{entry.item.summary}</p>
                  </article>
                ) : (
                  <article
                    key={`proj-${entry.item.name}-${index}`}
                    className="preview-card exp-card exp-card-project"
                  >
                    <h3>{entry.item.name}</h3>
                    <p className="preview-meta">
                      {entry.item.detail} • Project
                    </p>
                    <p>{entry.item.blurb}</p>
                  </article>
                )
              )}
            </div>
          </div>
          <div className="landing-actions section-actions">
            <Link className="cta-link" href="/experience">
              More experiences
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
