
/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * FOOTER COMPONENT
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Purpose: Renders the page footer with navigation links, social media icons,
 *          contact information, and copyright details.
 * 
 * Features:
 *   - Fade-in animation triggered on viewport intersection
 *   - Responsive design (mobile-first approach)
 *   - Social media integration (GitHub, LinkedIn, Email)
 *   - Navigation links to main page sections
 *   - Dynamic year generation for copyright notice
 * 
 * Dependencies:
 *   - React: Core library for component creation
 *   - useInView Hook: Custom hook for scroll-triggered visibility animation
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { useState } from "react";
import { useInView } from "../hooks/useInView";

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * CONSTANTS DEFINITION
 * ═══════════════════════════════════════════════════════════════════════════════
 */

/**
 * LINKS - Navigation links displayed in footer
 * 
 * Structure:
 *   @property {string} label      - Display text for the navigation link
 *   @property {string} href       - Anchor link to page sections (internal navigation)
 * 
 * Note: Links use hash (#) for internal page navigation with smooth scroll behavior
 */
const LINKS = [
  { label: "Projects",    href: "#projects"    },
  { label: "Experience",  href: "#experience"  },
  { label: "Philosofy",   href: "#philosophy"  },
];

/**
 * PROFITT - Owner contact information and personal details
 * 
 * Structure:
 *   @property {string} name    - Full name of the portfolio owner
 *   @property {string} email   - Contact email address
 * 
 * Usage: Referenced throughout the footer for contact information display
 */
const PROFITT = {
  name: "Natanael Pérez",
  email: "natanaelperezmeran551@gmail.com",
};

/**
 * gmailURL - Prefilled Gmail compose link
 * 
 * Functionality:
 *   - Generates a Gmail compose URL with pre-filled recipient (PROFITT.email)
 *   - Encodes all parameters for URL safety
 *   - Allows users to send emails directly from the portfolio
 * 
 * Parameters:
 *   - view=cm        : Opens Gmail in compose mode
 *   - fs=1           : Full screen compose window
 *   - to             : Recipient email address (pre-filled)
 *   - su             : Email subject line placeholder
 *   - body           : Email body placeholder
 * 
 * Note: URL encoding with encodeURIComponent() ensures special characters are safely transmitted
 */
const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFITT.email)}&su=${encodeURIComponent("Asunto")}&body=${encodeURIComponent("Cuerpo")}`;

/**
 * SOCIALS - Social media links and icons
 * 
 * Structure Array:
 *   @property {string} label  - Accessible label for screen readers and tooltips
 *   @property {string} href   - URL to social media profile or external service
 *   @property {JSX}    icon   - SVG icon component for visual representation
 * 
 * Icon Format:
 *   - SVG viewBox: "0 0 24 24" (24x24 coordinate system)
 *   - Class: "h-4 w-4" (Tailwind: 16x16 pixels)
 *   - Fill: "currentColor" (inherits parent text color)
 *   - Stroke: "currentColor" for outlined icons
 * 
 * Current Platforms:
 *   1. GitHub   - Source code repository and project portfolio
 *   2. LinkedIn - Professional network and experience showcase
 *   3. Email    - Direct contact link (uses gmailURL)
 */
const SOCIALS = [
  /**
   * GitHub Social Link
   * Purpose: Link to developer's GitHub profile for source code and project showcase
   */
  {
    label: "GitHub",
    href: "https://github.com/naten365",
    // GitHub Logo (Octopus silhouette) - Filled SVG, 24x24 viewBox
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },

  /**
   * LinkedIn Social Link
   * Purpose: Link to developer's LinkedIn profile for professional network and experience
   */
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/natanael-perez-meran-b8613b326/",
    // LinkedIn Logo (In silhouette within square) - Filled SVG, 24x24 viewBox
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },

  /**
   * Email Contact Link
   * Purpose: Direct email contact using prefilled Gmail compose window
   */
  {
    label: "Email",
    href: gmailURL,
    // Envelope Icon (outline) - Stroked SVG, 24x24 viewBox
    // Represents email communication and contact method
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];
 
/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * FOOTER FUNCTIONAL COMPONENT
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * React Component Signature:
 *   @returns {JSX.Element} Complete footer section with multiple content areas
 * 
 * Component Behavior:
 *   - Uses useInView hook for scroll-triggered fade-in animation
 *   - Triggers animation when footer enters viewport (10% visibility threshold)
 *   - Applies CSS transition for smooth opacity and position changes
 *   - Responsive layout: stacked on mobile, horizontal on desktop (sm breakpoint)
 * 
 * State Management:
 *   @const {useRef}  contentRef - DOM reference for Intersection Observer
 *   @const {boolean} visible    - Animation trigger flag (true when in viewport)
 ═══════════════════════════════════════════════════════════════════════════════
 */
function Footer() {
  /**
   * useInView Hook Initialization
   * 
   * Returns:
   *   @returns {Array} [contentRef, isVisible]
   *     - contentRef: useRef() - Attaches observer to footer container div
   *     - isVisible: boolean   - Becomes true when element enters viewport
   * 
   * Behavior:
   *   - Observes DOM element for intersection with viewport
   *   - Threshold: 10% of element must be visible to trigger
   *   - One-time trigger: Animation only plays when element first enters view
   */
  const [contentRef, visible] = useInView();
  
  /**
   * Dynamic Year Generation
   * 
   * Purpose: Generate current year for copyright notice
   * 
   * Implementation:
   *   - Creates new Date object
   *   - Extracts full year (e.g., 2024, 2025)
   *   - Used in copyright text at footer bottom
   * 
   * Note: Updates automatically each January 1st
   */
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-8 md:px-12 lg:px-20">
      {/* ═══════════════════════════════════════════════════════════════════════════
          FOOTER CONTAINER - Main wrapper with fade-in animation
          ═══════════════════════════════════════════════════════════════════════════
          
          Styling:
            - ref={contentRef}        : Attaches IntersectionObserver for animation trigger
            - max-w-5xl               : Maximum width constraint (64rem / 1024px)
            - mx-auto                 : Horizontally centered
            - transition-all          : Smooth CSS transition
            - duration-700            : 700ms animation duration
            - opacity-100/0           : Fade effect (100% to 0%)
            - translate-y-0/4         : Slide effect (0px to 1rem movement)
          
          Animation States:
            - Visible:   opacity-100, translate-y-0 (fully visible, normal position)
            - Hidden:    opacity-0,   translate-y-4 (transparent, moved down 1rem)
          
          ═══════════════════════════════════════════════════════════════════════════ */}
      <div ref={contentRef} className={`mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
 
        {/* ─────────────────────────────────────────────────────────────────────────
            SECTION 1: PRIMARY ROW - Top footer content
            ─────────────────────────────────────────────────────────────────────────
            
            Purpose: Display brand identity, navigation links, and social media icons
            
            Layout:
              - flex-col on mobile (vertical stacking)
              - flex-row on desktop (sm breakpoint, horizontal alignment)
              - justify-between: space between logo (left) and socials (right)
              - items-center: vertically centered
              - gap-5: spacing between flex items (mobile: 1.25rem)
            
            Responsive Behavior:
              - Mobile: Full width, centered items
              - Desktop: Logo left, Nav center, Socials right
            ───────────────────────────────────────────────────────────────────────── */}
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
 
          {/* ──────────────────────────────────────────────────────────────────────
              BRAND SECTION - Logo and portfolio identifier
              ──────────────────────────────────────────────────────────────────────
              
              Content:
                1. GitHub Logo Icon (SVG) - Brand recognizability
                2. Text: "natanael-pérez"  - Portfolio owner identifier
              
              Styling:
                - flex, gap-2        : Icon and text side by side
                - items-center       : Vertical alignment
                - font-mono          : Monospace font (technical aesthetic)
                - text-sm            : Small font size (14px)
                - font-semibold      : Bold weight (600)
                - text-gray-700      : Dark gray color
              ────────────────────────────────────────────────────────────────────── */}
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="font-mono text-sm font-semibold text-gray-700">natanael-pérez</span>
          </div>
 
          {/* ──────────────────────────────────────────────────────────────────────
              NAVIGATION SECTION - Footer links to page sections
              ──────────────────────────────────────────────────────────────────────
              
              Accessibility:
                - aria-label: Identifies navigation region for screen readers
              
              Responsive Display:
                - hidden by default
                - visible on sm breakpoint and above (≥640px)
                - Approach: Optimizes mobile viewport space
              
              Styling:
                - flex, gap-1        : Horizontal layout, minimal spacing
                - items-center       : Vertical center alignment
                - rounded-md         : 0.375rem border radius on link hover
              
              Link Styling:
                - px-3 py-1.5        : Padding (horizontal 12px, vertical 6px)
                - text-xs            : Extra small font (12px)
                - text-gray-500      : Medium gray color
                - transition-colors  : Smooth color transition on hover
                - hover:bg-gray-100  : Light gray background on mouse over
                - hover:text-gray-900: Dark gray text on mouse over
              ────────────────────────────────────────────────────────────────────── */}
          <nav className="hidden sm:flex items-center gap-1" aria-label="Footer navigation">
            {LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-1.5 text-xs text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                {label}
              </a>
            ))}
          </nav>
 
          {/* ──────────────────────────────────────────────────────────────────────
              SOCIAL MEDIA SECTION - External links with icons
              ──────────────────────────────────────────────────────────────────────
              
              Purpose: Provide quick access to social profiles and contact methods
              
              Styling:
                - flex, gap-1        : Horizontal arrangement, minimal spacing
                - items-center       : Center vertical alignment
              
              Icon Container Styling (per social link):
                - rounded-md         : Rounded corners (0.375rem)
                - p-2                : Padding on all sides (8px)
                - text-gray-400      : Light gray color (default state)
                - transition-colors  : Smooth color transition
                - hover:bg-gray-100  : Light background on hover
                - hover:text-gray-700: Darker text on hover
              
              Icon Properties:
                - h-4 w-4            : 16x16 pixels (Tailwind 4 class)
                - Fill vs Stroke:    : Determined by platform (filled/outlined)
              
              Link Behavior:
                - External links: target="_blank" (opens in new tab)
                - Internal links: no target attribute
                - rel="noopener noreferrer": Security attribute for external links
                - aria-label: Accessibility identifier
              ────────────────────────────────────────────────────────────────────── */}
          <div className="flex items-center gap-1">
            {SOCIALS.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-md p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
 
        {/* ─────────────────────────────────────────────────────────────────────────
            DIVIDER - Visual separator between top and bottom sections
            ─────────────────────────────────────────────────────────────────────────
            
            Purpose: Create visual hierarchy and section separation
            
            Styling:
              - my-5            : Margin top and bottom (1.25rem / 20px)
              - h-px            : Height of 1 pixel (hairline border)
              - bg-gray-100     : Very light gray color
            
            Semantics: Horizontal line element (improves readability for screen readers)
            ───────────────────────────────────────────────────────────────────────── */}
        <div className="my-5 h-px bg-gray-100" />
 
        {/* ─────────────────────────────────────────────────────────────────────────
            SECTION 2: SECONDARY ROW - Bottom footer content
            ─────────────────────────────────────────────────────────────────────────
            
            Purpose: Display copyright information and contact method
            
            Layout:
              - flex-col on mobile (vertical stacking)
              - flex-row on desktop (sm breakpoint, horizontal alignment)
              - justify-between: space between copyright (left) and email (right)
              - items-center: center alignment
              - gap-2: spacing between flex items
            
            Content Sections:
              1. Copyright Notice: "© [year] Natanael Pérez · Made with React & Tailwind"
              2. Email Contact: "Available for projects · [email link]"
            ───────────────────────────────────────────────────────────────────────── */}
        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
          {/* ────────────────────────────────────────────────────────────────────
              COPYRIGHT NOTICE
              ────────────────────────────────────────────────────────────────────
              
              Content:
                - Dynamically generated year using JavaScript Date object
                - Portfolio owner name (Natanael Pérez)
                - Technical stack attribution
              
              Styling:
                - font-mono          : Monospace font family
                - text-xs            : Extra small font size (12px)
                - text-gray-400      : Medium-light gray color
              
              Display: Always visible on all screen sizes
              ──────────────────────────────────────────────────────────────────── */}
          <p className="font-mono text-xs text-gray-400">
            © {year} Natanael Pérez · Made with React & Tailwind
          </p>

          {/* ────────────────────────────────────────────────────────────────────
              EMAIL CONTACT SECTION
              ────────────────────────────────────────────────────────────────────
              
              Purpose: Provide direct contact method and availability statement
              
              Structure:
                1. Static text: "Available for projects ·"
                2. Dynamic link: Email address (mailto or Gmail compose URL)
              
              Email Link Styling:
                - href={gmailURL}            : Opens prefilled Gmail compose window
                - text-gray-600              : Medium gray color (default)
                - underline                  : Text decoration
                - underline-offset-2         : 2px gap between text and line
                - hover:text-gray-900        : Dark gray on hover
                - transition-colors          : Smooth color transition
              
              Typography:
                - font-mono          : Monospace font (email address readability)
                - text-xs            : Extra small font size (12px)
                - text-gray-400      : Light gray color (static text)
              
              Accessibility:
                - Email link is keyboard-accessible and screen reader friendly
              ──────────────────────────────────────────────────────────────────── */}
          <p className="font-mono text-xs text-gray-400">
            Available for projects ·{" "}
            <a href={gmailURL} className="text-gray-600 underline underline-offset-2 hover:text-gray-900 transition-colors">
              natanaelperezmeran551@gmail.com
            </a>
          </p>
        </div>
 
      </div>
    </footer>
  );
}
 
export default Footer;