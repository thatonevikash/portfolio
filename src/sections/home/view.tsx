"use client";

import * as React from "react";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import SvgIcon from "@mui/material/SvgIcon";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ButtonBase from "@mui/material/ButtonBase";

import { RouterLink } from "@/lib/router-link";

// ---------------------------------------------------------------
// Design tokens
//
// A dark "terminal ink" base rather than pure black — keeps warmth
// without reaching for the acid-green-on-black default. Amber is the
// single loud accent (CRT phosphor, matches the terminal motif this
// page is built around); Quizforces' own brand green (#00A76F) is
// reused sparingly as a second accent so the SaaS project card reads
// as genuinely "his," not just another list item.
//
// Type: IBM Plex Mono carries anything code-shaped (labels, terminal
// text, data); IBM Plex Sans carries prose. Same type family, two
// optical roles — add both via next/font in your root layout:
//
//   import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
//   const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-mono" });
//   const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-sans" });
//   // then on <body className={`${plexMono.variable} ${plexSans.variable}`}>
// ---------------------------------------------------------------

const COLOR = {
  ink: "#0C1310",
  surface: "#131C17",
  surfaceHover: "#182722",
  line: "rgba(234, 243, 237, 0.09)",
  lineStrong: "rgba(234, 243, 237, 0.16)",
  textPrimary: "#EAF3ED",
  textMuted: "#8DA398",
  textFaint: "#5C6E65",
  amber: "#E8A33D",
  amberDim: "rgba(232, 163, 61, 0.14)",
  green: "#00A76F",
  greenDim: "rgba(0, 167, 111, 0.14)",
};

const FONT_MONO =
  "var(--font-mono), 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
const FONT_SANS =
  "var(--font-sans), 'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif";

// ---------------------------------------------------------------
// Icons — small inline SVGs, no external icon package dependency
// ---------------------------------------------------------------

function GithubIcon(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon viewBox="0 0 200 200" {...props}>
      <path
        fill="currentColor"
        d="M100 20C55.82 20 20 55.82 20 100C20 137.487 45.8133 168.853 80.6133 177.533C80.24 176.453 80 175.2 80 173.647V159.973C76.7533 159.973 71.3133 159.973 69.9467 159.973C64.4733 159.973 59.6067 157.62 57.2467 153.247C54.6267 148.387 54.1733 140.953 47.68 136.407C45.7533 134.893 47.22 133.167 49.44 133.4C53.54 134.56 56.94 137.373 60.14 141.547C63.3267 145.727 64.8267 146.673 70.78 146.673C73.6667 146.673 77.9867 146.507 82.0533 145.867C84.24 140.313 88.02 135.2 92.64 132.787C66 130.047 53.2867 116.793 53.2867 98.8C53.2867 91.0534 56.5867 83.56 62.1933 77.2467C60.3533 70.98 58.04 58.2 62.9 53.3333C74.8867 53.3333 82.1333 61.1067 83.8733 63.2067C89.8467 61.16 96.4067 60 103.3 60C110.207 60 116.793 61.16 122.78 63.22C124.5 61.1334 131.753 53.3333 143.767 53.3333C148.647 58.2067 146.307 71.04 144.447 77.2934C150.02 83.5934 153.3 91.0667 153.3 98.8C153.3 116.78 140.607 130.027 114.007 132.78C121.327 136.6 126.667 147.333 126.667 155.42V173.647C126.667 174.34 126.513 174.84 126.433 175.433C157.607 164.507 180 134.907 180 100C180 55.82 144.18 20 100 20Z"
      />
    </SvgIcon>
  );
}

function LinkedinIcon(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.11 20.45H3.56V9h3.55v11.45ZM22.22 0H1.78C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.78 24h20.44C23.2 24 24 23.22 24 22.25V1.75C24 .78 23.2 0 22.22 0Z"
      />
    </SvgIcon>
  );
}

function XIcon(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231ZM17.083 19.77h1.833L7.004 4.126H5.036Z"
      />
    </SvgIcon>
  );
}

function DevIcon(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M7.42 10.05c-.18-.16-.46-.24-.85-.24H6v4.32h.57c.39 0 .67-.08.85-.24.24-.2.35-.61.35-1.9s-.11-1.74-.35-1.94Zm14.61-4.55H2c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2ZM8.53 14.6c-.35.44-.99.66-1.9.66H4.5V8.24h2.13c.9 0 1.55.24 1.9.68.35.44.53 1.15.53 2.31 0 1.14-.18 2.03-.53 2.37Zm5.02-4.68h-2.4v1.14h1.98v1.63h-1.98v1.24h2.4v1.62h-4.14V8.24h4.14v1.68Zm5.5 5.98h-1.9L15.03 8.24h1.94l1.12 4.66 1.11-4.66h1.86l-2.01 7.66Z"
      />
    </SvgIcon>
  );
}

function ArrowUpRightIcon(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </SvgIcon>
  );
}

// ---------------------------------------------------------------
// Terminal hero — types out real facts as shell commands, the
// signature element the rest of the page's motif takes its cue from
// ---------------------------------------------------------------

type TerminalLine = { cmd: string; out: string[] };

const TERMINAL_LINES: TerminalLine[] = [
  { cmd: "whoami", out: ["vikash-kumar"] },
  {
    cmd: "cat role.txt",
    out: [
      "co-founder @ quizforces",
      "self-taught dev, building since apr 2023",
    ],
  },
  { cmd: "pwd", out: ["~/india/jamshedpur"] },
];

function TerminalHero() {
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [lineIdx, setLineIdx] = React.useState(0);
  const [cmdChars, setCmdChars] = React.useState(0);
  const [showOut, setShowOut] = React.useState(false);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    function run() {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReducedMotion(mq.matches);
      if (mq.matches) setDone(true);
    }
    run();
  }, []);

  React.useEffect(() => {
    if (reducedMotion || done) return undefined;

    const current = TERMINAL_LINES[lineIdx];
    if (!current) return undefined;

    if (cmdChars < current.cmd.length) {
      const t = setTimeout(() => setCmdChars((c) => c + 1), 32);
      return () => clearTimeout(t);
    }
    if (!showOut) {
      const t = setTimeout(() => setShowOut(true), 260);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      if (lineIdx + 1 < TERMINAL_LINES.length) {
        setLineIdx((i) => i + 1);
        setCmdChars(0);
        setShowOut(false);
      } else {
        setDone(true);
      }
    }, 520);
    return () => clearTimeout(t);
  }, [cmdChars, showOut, lineIdx, reducedMotion, done]);

  const linesToRender = reducedMotion
    ? TERMINAL_LINES
    : TERMINAL_LINES.slice(0, lineIdx + 1);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 560,
        borderRadius: 2,
        overflow: "hidden",
        border: `1px solid ${COLOR.lineStrong}`,
        bgcolor: COLOR.surface,
        boxShadow: "0 30px 80px -30px rgba(0,0,0,0.6)",
      }}
    >
      <Stack
        direction="row"
        spacing={0.75}
        sx={{
          px: 1.75,
          py: 1.1,
          borderBottom: `1px solid ${COLOR.line}`,
          alignItems: "center",
        }}
      >
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <Box
            key={c}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: c,
              opacity: 0.85,
            }}
          />
        ))}
        <Typography
          sx={{
            ml: 1,
            fontFamily: FONT_MONO,
            fontSize: 12,
            color: COLOR.textFaint,
            letterSpacing: 0.4,
          }}
        >
          vikash@dev — zsh
        </Typography>
      </Stack>

      <Box sx={{ px: 2.5, py: 2.5, minHeight: 210 }}>
        {linesToRender.map((line, i) => {
          const isCurrent = !reducedMotion && i === lineIdx && !done;
          const typedCmd = isCurrent ? line.cmd.slice(0, cmdChars) : line.cmd;
          const outVisible = reducedMotion || !isCurrent || showOut;

          return (
            <Box key={line.cmd} sx={{ mb: 1.5 }}>
              <Typography
                component="div"
                sx={{
                  fontFamily: FONT_MONO,
                  fontSize: { xs: 13.5, sm: 14.5 },
                  color: COLOR.textPrimary,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box component="span" sx={{ color: COLOR.green }}>
                  ➜
                </Box>
                <Box component="span" sx={{ color: COLOR.amber }}>
                  ~
                </Box>
                <Box component="span">{typedCmd}</Box>
                {isCurrent && cmdChars < line.cmd.length && (
                  <Box
                    component="span"
                    sx={{
                      width: 7,
                      height: 15,
                      bgcolor: COLOR.textPrimary,
                      animation: "blink 1s steps(1) infinite",
                      "@keyframes blink": {
                        "50%": { opacity: 0 },
                      },
                    }}
                  />
                )}
              </Typography>
              {outVisible &&
                line.out.map((o) => (
                  <Typography
                    key={o}
                    sx={{
                      fontFamily: FONT_MONO,
                      fontSize: { xs: 13, sm: 13.5 },
                      color: COLOR.textMuted,
                      pl: 3,
                      lineHeight: 1.7,
                    }}
                  >
                    {o}
                  </Typography>
                ))}
            </Box>
          );
        })}
        {done && (
          <Typography
            component="div"
            sx={{
              fontFamily: FONT_MONO,
              fontSize: { xs: 13.5, sm: 14.5 },
              color: COLOR.textPrimary,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box component="span" sx={{ color: COLOR.green }}>
              ➜
            </Box>
            <Box component="span" sx={{ color: COLOR.amber }}>
              ~
            </Box>
            <Box
              component="span"
              sx={{
                width: 7,
                height: 15,
                bgcolor: COLOR.textPrimary,
                animation: "blink 1s steps(1) infinite",
                "@keyframes blink": { "50%": { opacity: 0 } },
              }}
            />
          </Typography>
        )}
      </Box>
    </Box>
  );
}

// ---------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2.5 }}>
      <Box sx={{ width: 22, height: 1, bgcolor: COLOR.amber }} />
      <Typography
        sx={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          color: COLOR.amber,
          letterSpacing: 0.3,
        }}
      >
        {children}
      </Typography>
    </Stack>
  );
}

function Section({
  id,
  children,
  sx,
}: {
  id: string;
  children: React.ReactNode;
  sx?: object;
}) {
  return (
    <Box
      id={id}
      component="section"
      sx={{
        py: { xs: 9, md: 13 },
        borderBottom: `1px solid ${COLOR.line}`,
        ...sx,
      }}
    >
      <Container maxWidth="md">{children}</Container>
    </Box>
  );
}

// ---------------------------------------------------------------
// Data
// ---------------------------------------------------------------

const STATS = [
  { label: "repositories", value: "38" },
  { label: "stars earned", value: "17" },
  { label: "coding since", value: "2023" },
  { label: "oss tools shipped", value: "3+" },
];

const STACK_GROUPS = [
  {
    file: "frontend",
    deps: [
      "next",
      "react",
      "@mui/material",
      "zustand",
      "typescript",
      "react-query",
      "react-hook-form",
    ],
  },
  {
    file: "backend",
    deps: ["node", "express", "mongodb"],
  },
];

const PROJECTS = [
  {
    tag: "saas · co-founder",
    name: "Quizforces",
    desc: "An interactive teaching platform for K-12 educators — quizzes, slides, docs, and video lessons, built end-to-end with a slice-based Zustand store architecture.",
    stackLine: "next.js 15 · react 19 · mui · zustand · react query",
    href: "https://quizforces.com/",
    cta: "Visit site",
  },
  {
    tag: "cli · npm · most active",
    name: "create-next-mui",
    desc: "Scaffolds a Next.js + MUI project in a single command, so setting up the stack stops eating the first afternoon of a new build.",
    stackLine: "npx create-next-mui",
    href: "https://github.com/thatonevikash/create-next-mui",
    cta: "View repo",
  },
  {
    tag: "cli · npm",
    name: "caselyjs",
    desc: "Renames a thousand-plus files and directories across a codebase in one pass — built for the migrations nobody wants to do by hand.",
    stackLine: "npm i -g caselyjs",
    href: "https://github.com/thatonevikash/caselyjs",
    cta: "View repo",
  },
  {
    tag: "cli · open source",
    name: "nova",
    desc: "An AI terminal assistant that maps plain-language requests to the shell commands that actually do them.",
    stackLine: 'nova "undo my last commit"',
    href: "https://github.com/thatonevikash/nova",
    cta: "View repo",
  },
];

const SOCIALS = [
  {
    key: "github",
    label: "github",
    handle: "thatonevikash",
    href: "https://github.com/thatonevikash/",
    Icon: GithubIcon,
  },
  {
    key: "linkedin",
    label: "linkedin",
    handle: "thatonevikash",
    href: "https://www.linkedin.com/in/thatonevikash/",
    Icon: LinkedinIcon,
  },
  {
    key: "x",
    label: "x",
    handle: "thatonevikash",
    href: "https://x.com/thatonevikash",
    Icon: XIcon,
  },
  {
    key: "devto",
    label: "dev.to",
    handle: "thatonevikash",
    href: "https://dev.to/thatonevikash",
    Icon: DevIcon,
  },
];

// ---------------------------------------------------------------
// Page
// ---------------------------------------------------------------

export function HomeView() {
  return (
    <Box
      sx={{
        bgcolor: COLOR.ink,
        color: COLOR.textPrimary,
        fontFamily: FONT_SANS,
        backgroundImage:
          "radial-gradient(rgba(234,243,237,0.045) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* ---------------------------------------------------- HERO */}
      <Box component="header" sx={{ borderBottom: `1px solid ${COLOR.line}` }}>
        <Container maxWidth="md">
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 6, md: 8 }}
            sx={{
              minHeight: { md: "92vh" },
              py: { xs: 10, md: 0 },
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Stack spacing={3.5} sx={{ flex: 1 }}>
              <Chip
                label="available for interesting problems"
                sx={{
                  alignSelf: "flex-start",
                  bgcolor: COLOR.amberDim,
                  color: COLOR.amber,
                  border: `1px solid rgba(232,163,61,0.35)`,
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  height: 26,
                }}
              />
              <Typography
                sx={{
                  fontFamily: FONT_MONO,
                  fontWeight: 600,
                  fontSize: { xs: 34, sm: 42, md: 50 },
                  lineHeight: 1.08,
                  letterSpacing: -0.5,
                }}
              >
                I build the tools I wish already existed.
              </Typography>
              <Typography
                sx={{
                  color: COLOR.textMuted,
                  fontSize: { xs: 16, md: 17.5 },
                  lineHeight: 1.7,
                  maxWidth: 480,
                }}
              >
                Vikash Kumar — self-taught developer and co-founder of{" "}
                <Box component="span" sx={{ color: COLOR.textPrimary }}>
                  Quizforces
                </Box>
                . I spend most of my time in Next.js and MUI, and the rest of it
                shipping open-source CLIs for the parts of the workflow that
                shouldn&apos;t take longer than the idea did.
              </Typography>
              <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
                <ButtonBase
                  component={RouterLink}
                  href="https://github.com/thatonevikash/"
                  target="_blank"
                  sx={{
                    px: 2.5,
                    py: 1.2,
                    borderRadius: 1.5,
                    bgcolor: COLOR.amber,
                    color: COLOR.ink,
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 600,
                    gap: 0.75,
                    transition: "opacity 0.15s ease",
                    "&:hover": { opacity: 0.88 },
                  }}
                >
                  View GitHub <ArrowUpRightIcon sx={{ fontSize: 16 }} />
                </ButtonBase>
                <ButtonBase
                  component={RouterLink}
                  href="#projects"
                  sx={{
                    px: 2.5,
                    py: 1.2,
                    borderRadius: 1.5,
                    border: `1px solid ${COLOR.lineStrong}`,
                    color: COLOR.textPrimary,
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 600,
                    transition: "border-color 0.15s ease",
                    "&:hover": { borderColor: COLOR.amber },
                  }}
                >
                  See the work
                </ButtonBase>
              </Stack>
            </Stack>

            <Box
              sx={{
                flex: 1,
                width: "100%",
                display: "flex",
                justifyContent: { xs: "flex-start", md: "flex-end" },
              }}
            >
              <TerminalHero />
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* ---------------------------------------------------- ABOUT */}
      <Section id="about">
        <Eyebrow>$ cat about.md</Eyebrow>
        <Typography
          sx={{
            fontSize: { xs: 18, md: 20 },
            lineHeight: 1.85,
            color: COLOR.textPrimary,
            maxWidth: 640,
          }}
        >
          I started writing code in April 2023 with no formal background in it.
          A couple of years in, I&apos;m co-running Quizforces end to end —
          architecting the frontend state, wiring up the editor, shipping
          features teachers actually use — and maintaining a handful of
          open-source CLIs on the side, mostly because I got tired of doing the
          same setup steps by hand.
        </Typography>

        <Stack
          direction="row"
          sx={{
            mt: 6,
            flexWrap: "wrap",
            gap: { xs: 3, sm: 5 },
          }}
        >
          {STATS.map((s) => (
            <Box key={s.label}>
              <Typography
                sx={{
                  fontFamily: FONT_MONO,
                  fontSize: { xs: 26, md: 30 },
                  fontWeight: 600,
                  color: COLOR.amber,
                  lineHeight: 1,
                }}
              >
                {s.value}
              </Typography>
              <Typography
                sx={{
                  fontFamily: FONT_MONO,
                  fontSize: 12.5,
                  color: COLOR.textFaint,
                  mt: 0.75,
                }}
              >
                {s.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Section>

      {/* ---------------------------------------------------- STACK */}
      <Section id="stack">
        <Eyebrow>$ cat package.json</Eyebrow>
        <Stack spacing={3}>
          {STACK_GROUPS.map((group) => (
            <Box
              key={group.file}
              sx={{
                border: `1px solid ${COLOR.line}`,
                borderRadius: 2,
                bgcolor: COLOR.surface,
                overflow: "hidden",
              }}
            >
              <Typography
                sx={{
                  fontFamily: FONT_MONO,
                  fontSize: 12.5,
                  color: COLOR.textFaint,
                  px: 2.5,
                  py: 1.25,
                  borderBottom: `1px solid ${COLOR.line}`,
                }}
              >
                &quot;{group.file}&quot;
              </Typography>
              <Stack direction="row" sx={{ p: 2, flexWrap: "wrap", gap: 1 }}>
                {group.deps.map((dep) => (
                  <Chip
                    key={dep}
                    label={dep}
                    sx={{
                      fontFamily: FONT_MONO,
                      fontSize: 12.5,
                      bgcolor: COLOR.surfaceHover,
                      color: COLOR.textPrimary,
                      border: `1px solid ${COLOR.line}`,
                      height: 30,
                    }}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Section>

      {/* -------------------------------------------------- PROJECTS */}
      <Section id="projects">
        <Eyebrow>$ ls projects/</Eyebrow>
        <Stack spacing={2.5}>
          {PROJECTS.map((p) => (
            <Box
              key={p.name}
              component={Link}
              href={p.href}
              target="_blank"
              rel="noopener"
              sx={{
                display: "block",
                textDecoration: "none",
                p: { xs: 2.5, sm: 3.5 },
                border: `1px solid ${COLOR.line}`,
                borderRadius: 2,
                bgcolor: COLOR.surface,
                transition: "border-color 0.15s ease, transform 0.15s ease",
                "&:hover": {
                  borderColor: COLOR.amber,
                  transform: "translateY(-2px)",
                },
                "&:focus-visible": {
                  outline: `2px solid ${COLOR.amber}`,
                  outlineOffset: 2,
                },
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 1.5, sm: 3 }}
                sx={{ justifyContent: "space-between" }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      color: COLOR.green,
                      mb: 0.75,
                    }}
                  >
                    {p.tag}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center", mb: 1 }}
                  >
                    <Typography
                      sx={{
                        fontFamily: FONT_MONO,
                        fontSize: { xs: 18, sm: 20 },
                        fontWeight: 600,
                        color: COLOR.textPrimary,
                      }}
                    >
                      {p.name}
                    </Typography>
                    <ArrowUpRightIcon
                      sx={{ fontSize: 16, color: COLOR.textFaint }}
                    />
                  </Stack>
                  <Typography
                    sx={{
                      color: COLOR.textMuted,
                      fontSize: 14.5,
                      lineHeight: 1.7,
                      maxWidth: 520,
                    }}
                  >
                    {p.desc}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: FONT_MONO,
                      fontSize: 12.5,
                      color: COLOR.textFaint,
                      mt: 1.5,
                    }}
                  >
                    {p.stackLine}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          ))}
        </Stack>
      </Section>

      {/* --------------------------------------------------- WRITING */}
      <Section id="writing">
        <Eyebrow>$ tail -f blog.log</Eyebrow>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          sx={{ alignItems: { sm: "center" }, justifyContent: "space-between" }}
        >
          <Typography
            sx={{
              color: COLOR.textMuted,
              fontSize: 16,
              lineHeight: 1.8,
              maxWidth: 460,
            }}
          >
            I write up what building Quizforces and the CLIs actually involves —
            the frontend architecture calls, the debugging detours, the parts
            that don&apos;t make it into the changelog.
          </Typography>
          <ButtonBase
            component={RouterLink}
            href="https://dev.to/thatonevikash"
            target="_blank"
            sx={{
              px: 2.5,
              py: 1.2,
              borderRadius: 1.5,
              border: `1px solid ${COLOR.lineStrong}`,
              color: COLOR.textPrimary,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 600,
              gap: 0.75,
              flexShrink: 0,
              transition: "border-color 0.15s ease",
              "&:hover": { borderColor: COLOR.amber },
            }}
          >
            Read on dev.to <ArrowUpRightIcon sx={{ fontSize: 16 }} />
          </ButtonBase>
        </Stack>
      </Section>

      {/* --------------------------------------------------- CONNECT */}
      <Box component="footer" sx={{ py: { xs: 9, md: 12 } }}>
        <Container maxWidth="md">
          <Eyebrow>$ cat socials.json</Eyebrow>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 1.5,
              mb: 7,
            }}
          >
            {SOCIALS.map(({ key, label, handle, href, Icon }) => (
              <Stack
                key={key}
                component={Link}
                href={href}
                target="_blank"
                rel="noopener"
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  textDecoration: "none",
                  px: 2,
                  py: 1.75,
                  border: `1px solid ${COLOR.line}`,
                  borderRadius: 1.5,
                  bgcolor: COLOR.surface,
                  transition: "border-color 0.15s ease",
                  "&:hover": { borderColor: COLOR.amber },
                  "&:focus-visible": {
                    outline: `2px solid ${COLOR.amber}`,
                    outlineOffset: 2,
                  },
                }}
              >
                <Icon sx={{ fontSize: 18, color: COLOR.textPrimary }} />
                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      color: COLOR.textFaint,
                    }}
                  >
                    &quot;{label}&quot;
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: FONT_MONO,
                      fontSize: 14,
                      color: COLOR.textPrimary,
                    }}
                  >
                    &quot;@{handle}&quot;
                  </Typography>
                </Box>
                <ArrowUpRightIcon
                  sx={{ fontSize: 15, color: COLOR.textFaint }}
                />
              </Stack>
            ))}
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              justifyContent: "space-between",
              alignItems: { sm: "center" },
              pt: 4,
              borderTop: `1px solid ${COLOR.line}`,
            }}
          >
            <Typography
              sx={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                color: COLOR.textFaint,
              }}
            >
              Jamshedpur, India — {new Date().getFullYear()}
            </Typography>
            <Typography
              sx={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                color: COLOR.textFaint,
              }}
            >
              built with next.js 16 · react 19 · mui v9
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
