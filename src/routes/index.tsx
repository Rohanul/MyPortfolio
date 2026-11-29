import { createFileRoute } from "@tanstack/react-router";
import {
  Navbar,
  Hero,
  Experience,
  Education,
  Skills,
  Projects,
  Contact,
  Footer,
} from "@/components/portfolio/Sections";

const title = "Rohanul Islam Fahem — Finance, Frontend & AI Automation";
const description =
  "Portfolio of Rohanul Islam Fahem, a finance graduate, frontend developer and AI automation enthusiast based in Dhaka.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        

        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
