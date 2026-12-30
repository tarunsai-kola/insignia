import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/best-wardrobe-materials-bangalore-weather.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Best Wardrobe Material for Bangalore | Plywood vs HDHMR";
const DESCRIPTION =
  "Compare BWP 710, BWR, MR plywood, HDHMR, MDF and particleboard for Bangalore monsoon humidity. Find the best wardrobe core and shutter materials before you buy.";

export const metadata = buildPageMetadata({
  path: "/best-wardrobe-materials-bangalore-weather",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/sliding-7.webp",
  ogType: "article",
});

const WEATHER_MATERIAL_FAQS = [
  {
    question: "Which wardrobe core material handles Bangalore monsoon humidity best?",
    answer:
      "Boiling-Water-Resistant BWR (IS:303) and Boiling-Water-Proof marine plywood (BWP IS:710) deliver the strongest structural moisture resistance and screw-holding strength for wardrobe carcass boxes—particularly along outer walls and attached bathroom partitions.",
  },
  {
    question: "Can HDHMR boards be used safely for Bangalore bedroom wardrobes?",
    answer:
      "Yes—high-density, high-moisture-resistant (HDHMR) boards provide superior screw retention and crisp flat surfaces ideal for smooth shutters and routed profiles inside dry bedrooms, though sealing all edges cleanly via automated PUR edge-banding remains critical.",
  },
  {
    question: "Should I avoid particleboard for custom wardrobes in Bangalore?",
    answer:
      "Yes for long-term custom fitted wardrobes. Standard compressed-wood particleboard absorbs ambient monsoon moisture fast around exposed fastener holes and bottom skirting, leading to hinge pull-outs and mid-shelf sagging.",
  },
  {
    question: "Is BWR plywood enough or do I need BWP IS:710 inside bedrooms?",
    answer:
      "Dry ventilated bedrooms perform reliably on BWR IS:303 plywood or calibrated MR/HDHMR dry carcasses, whereas wardrobes backing onto bathroom wet walls, damp masonry shafts, or ground-floor plinths strongly justify BWP IS:710 plywood.",
  },
  {
    question: "What maintenance prevents musty smells inside Bangalore wardrobes during monsoon months?",
    answer:
      "Pair damp-sealed plywood backing against outer walls with seasonal silica moisture absorbers, occasional door airflow on humid evenings, prompt wipe-drying after cleaning, and concealed camphor/dehumidifier pouches rather than bare exposed wood interiors.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/best-wardrobe-materials-bangalore-weather",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            {
              name: "Best Wardrobe Material for Bangalore Weather",
              path: "/best-wardrobe-materials-bangalore-weather",
            },
          ],
          image: "/images/sliding-7.webp",
          imageCaption: "Best Wardrobe Materials for Bangalore Weather",
          article: {
            headline: "Best Wardrobe Materials for Bangalore Weather",
            description: DESCRIPTION,
            articleSection: "Materials",
            datePublished: "2026-12-25",
          },
          faqs: WEATHER_MATERIAL_FAQS,
        })}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
