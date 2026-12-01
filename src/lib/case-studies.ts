export interface CaseStudySection {
  badge: string;
  title: string;
  paragraphs: string[];
}

export interface CaseStudy {
  intro: string;
  sections: CaseStudySection[];
  techStack: string[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  twoplus: {
    intro:
      "TwoPlus is a gym management workspace built for independent gyms in India — members, memberships, payments, attendance, and payroll handled from one app made to work on a phone at the front desk.",
    sections: [
      {
        badge: "Brief",
        title: "Run a gym from the front desk.",
        paragraphs: [
          "Independent gyms juggle memberships, renewal payments, daily attendance, and trainer payroll across spreadsheets and paper. TwoPlus pulls all of it into a single workspace.",
          "The product is built for the operator standing at the front desk — everything reachable on a phone, mid-conversation, without switching apps.",
        ],
      },
      {
        badge: "Approach",
        title: "One workspace, phone-first.",
        paragraphs: [
          "The design treats a 10-second check-in as the primary interaction: find the member, mark attendance, and get back to the counter. Memberships and payments follow the same quick rhythm.",
          "Data stays in one place — members, plans, payments, attendance, and payroll — so nothing needs re-keying between systems.",
        ],
      },
      {
        badge: "Outcome",
        title: "A product for independent gyms.",
        paragraphs: [
          "TwoPlus ships as a live web app for Indian independent gyms, focused on the operational core of running a gym rather than administrative overhead.",
        ],
      },
    ],
    techStack: ["Vite", "React", "Supabase", "Phone-first UI"],
  },
  "seven-greens": {
    intro:
      "A website for Seven Greens Solar Systems, an ISO 9001:2015 certified solar EPC company in Mumbai — covering everything from rooftop net metering for societies to solar street lights, water heaters, and LED retrofits.",
    sections: [
      {
        badge: "Brief",
        title: "Give a solar EPC brand authority online.",
        paragraphs: [
          "Seven Greens engineers and installs solar systems for homes, societies, factories, and government campuses. The site had to carry the proof — installed capacity, sector experience, and customer reviews — and turn it into enquiries.",
          "It also had to serve as a lead-generation channel with quote requests flowing directly to the team.",
        ],
      },
      {
        badge: "Approach",
        title: "Show the work and make contact easy.",
        paragraphs: [
          "We structured the site around the sectors Seven Greens serves — real estate, industrial, education, and government — each backed by photos from live installations.",
          "Reviews from Google and JustDial give social proof, while a dedicated quote form, WhatsApp contact, and a free-site-visit call-to-action keep the path to an enquiry short.",
        ],
      },
      {
        badge: "Outcome",
        title: "A credible, enquiry-ready site.",
        paragraphs: [
          "Seven Greens now has a live, SEO-friendly presence that documents 100MW+ of commissioned capacity and routes quote requests straight to the team, backed by an ISO certification badge and a strong reviews wall.",
        ],
      },
    ],
    techStack: [
      "SSR SEO",
      "Schema.org structured data",
      "Lead-capture forms",
      "WhatsApp integration",
    ],
  },
  quintelist: {
    intro:
      "Quintelist is an AI-powered lead generation product with a dedicated sign-in workspace where teams log in to organize, qualify, and act on their leads.",
    sections: [
      {
        badge: "Brief",
        title: "A workspace purpose-built for leads.",
        paragraphs: [
          "Quintelist focuses on one job — lead generation. The public face is a focused product site that hands off into an authenticated application workspace.",
          "Rather than burying the tool in marketing pages, the site leads users straight to a sign-in screen, making the product the destination.",
        ],
      },
      {
        badge: "Approach",
        title: "Keep the path to the product clear.",
        paragraphs: [
          "We kept the marketing surface minimal and put authentication front and center, so existing users land in their leads with a single click.",
          "A clean, distraction-free login and sign-up flow supports both new accounts and returning users.",
        ],
      },
      {
        badge: "Outcome",
        title: "Live and ready for users.",
        paragraphs: [
          "Quintelist is live as an AI lead generation product with a working account system and workspace — the entry point to managing a pipeline of leads.",
        ],
      },
    ],
    techStack: ["Authentication", "Responsive app UI", "AI-powered lead pipeline"],
  },
  "gym-56": {
    intro:
      "A premium fitness website engineered to feel as considered as the training floor — smooth motion, sharp UI, zero clutter.",
    sections: [
      {
        badge: "Brief",
        title: "Sell the energy before the first visit.",
        paragraphs: [
          "Gym 56 needed a site that converted curiosity into memberships. The existing options in the market felt generic — template gyms with stock photos and no sense of brand.",
          "The goal: a modern fitness presence with premium UI and motion that makes the gym feel elite the moment the page loads.",
        ],
      },
      {
        badge: "Approach",
        title: "Motion with intent.",
        paragraphs: [
          "We designed around hierarchy and restraint — bold typography, disciplined spacing, and animations that guide attention rather than decorate. Every transition was tuned for smoothness on mid-range phones, not just demo laptops.",
          "Membership plans, schedules, and highlights were structured so a prospective member can decide in under a minute.",
        ],
      },
      {
        badge: "Outcome",
        title: "A site that trains as hard as the brand.",
        paragraphs: [
          "Gym 56 went live with a polished, animation-rich experience that stands apart from template competitors. The interface feels premium, loads fast, and gives the gym a digital front door matching its in-person energy.",
        ],
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  donayan: {
    intro:
      "A personal portfolio for Doyana Shadev — freelance director's assistant and creative producer — where the work leads and everything else gets out of the way.",
    sections: [
      {
        badge: "Brief",
        title: "Show the work, not the template.",
        paragraphs: [
          "Donayan works across commercials, brand films, music videos, and fashion campaigns. The portfolio had to carry that range with the confidence of a production log — not a generic agency theme.",
          "The site needed to feel editorial and bold while staying fast, searchable, and easy to update as new projects shipped.",
        ],
      },
      {
        badge: "Approach",
        title: "Editorial layout, project-forward storytelling.",
        paragraphs: [
          "We put projects at the center of the experience — large visuals, concise case framing, and a browsing rhythm that feels like flipping through a lookbook.",
          "Type and motion were kept deliberate: enough personality to signal creative caliber, never enough to upstage the work itself.",
        ],
      },
      {
        badge: "Outcome",
        title: "A portfolio that closes the gap between reel and reputation.",
        paragraphs: [
          "Donayan launched with a distinctive online presence that showcases commercial, brand-film, and production work in a format clients and collaborators actually enjoy exploring — live, responsive, and simple to extend.",
        ],
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  policyadda: {
    intro:
      "An insurance discovery and advisory platform — complex product categories, plain-language guidance, and lead capture across a language-switching audience.",
    sections: [
      {
        badge: "Brief",
        title: "Insurance without the intimidation.",
        paragraphs: [
          "PolicyAdda helps people understand, compare, and get assistance with insurance — health, motor, life, business, property, and travel — with an insurer partner wall and paths from enquiry to support.",
          "The challenge was density: dozens of product pages, renewal flows, claims guidance, and FAQs, all of which had to feel clear and trustworthy to a first-time buyer, with an English UI plus a second-locale switcher.",
        ],
      },
      {
        badge: "Approach",
        title: "Structure the complexity out of the experience.",
        paragraphs: [
          "We organized the catalog into deep but navigable category trees, with every product page following the same rhythm — what it covers, why it matters, how to enquire — so users learn the pattern once.",
          "Enquiry forms, WhatsApp and call CTAs, partner and claims content, and trust signals (testimonials, insurer logos, IRDAI-aware disclosures) were woven in without turning the site into a form farm. Language switching and a responsive mobile-first build met the audience where they are.",
        ],
      },
      {
        badge: "Outcome",
        title: "A platform ready for real enquiries.",
        paragraphs: [
          "PolicyAdda is live as a full insurance discovery site — searchable categories, structured policy information, lead capture, and support paths from quote to claim. The foundation scales as new products and insurer partnerships come online.",
        ],
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Lead Capture"],
  },
  techsc0ut: {
    intro:
      "A custom PC builder web app — component catalogs, compatibility checking, comparison, and shareable builds — currently in development.",
    sections: [
      {
        badge: "Brief",
        title: "Make PC building feel guided, not guesswork.",
        paragraphs: [
          "TechScout set out to help people assemble custom PCs with real-time compatibility checking, product comparison, and clearer guidance for gaming and workstation builds.",
          "The work is underway: frontend foundations first, data and deploy endpoints layered in as the product stabilizes.",
        ],
      },
      {
        badge: "Approach",
        title: "Build the builder before the polish.",
        paragraphs: [
          "Information architecture and core loops come first — how builders find components, validate compatibility, estimate power, and save a configuration — before surface-level spectacle.",
          "The stack favors fast iteration (Vite + React) so the product can evolve with its catalog instead of against it.",
        ],
      },
      {
        badge: "Status",
        title: "Work in progress.",
        paragraphs: [
          "TechSc0ut is marked WIP. The public deploy is a live frontend shell; backend data endpoints are not yet available on this URL, so catalog-backed features are incomplete in production.",
        ],
      },
    ],
    techStack: ["Vite", "React", "TanStack Query", "Radix UI", "Vercel"],
  },
  exyo: {
    intro:
      "EXYO is a personal streaming platform built on Stremio, bringing movies, TV shows, anime, and documentaries together under one clean interface.",
    sections: [
      {
        badge: "Brief",
        title: "Stream everything without the clutter.",
        paragraphs: [
          "EXYO unifies movies, TV shows, anime, and documentaries into a single personal streaming hub. The goal is a fast, focused way to browse and play content without jumping between services.",
          "The platform leans on Stremio's ecosystem to aggregate content into one searchable library.",
        ],
      },
      {
        badge: "Approach",
        title: "A fast, app-like front end.",
        paragraphs: [
          "We built EXYO as a responsive single-page app tuned for snappy navigation across large catalogs, with a streaming-brand visual identity.",
          "The interface prioritizes discovery — clear categories and a single search point — so content is a tap away.",
        ],
      },
      {
        badge: "Outcome",
        title: "A live streaming platform.",
        paragraphs: [
          "EXYO is live as a personal streaming platform, ready for users to browse and play their favorite movies, shows, anime, and documentaries.",
        ],
      },
    ],
    techStack: ["Vite", "React", "Stremio", "Responsive SPA"],
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES[slug];
}
