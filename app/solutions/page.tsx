import Link from "next/link";
import InfoCard from "../../components/InfoCard";
import { products } from "../../lib/products";

const solutions = [
  {
    title: "Conversational Systems",
    text: "Task-oriented assistants with RAG pipelines, multilingual support, and retrieval from trusted institutional sources."
  },
  {
    title: "Autonomous Multi-Agent Workflows",
    text: "Domain-specific agent systems for analysis, execution, control, and final decision support."
  },
  {
    title: "Computer Vision Intelligence",
    text: "Video and image understanding systems that classify, detect, compare, and trace digital media at scale."
  }
];

export default function SolutionsPage() {
  return (
    <div className="page-shell">
      <section className="glass section-block">
        <p className="eyebrow">Solutions</p>
        <h1>Software products engineered around real workflows.</h1>
        <p className="lead">
          We design and build end-to-end systems with clear outcomes: faster
          operations, better decisions, and dependable user experiences.
        </p>
      </section>

      <section className="case-grid">
        {solutions.map((item, index) => (
          <InfoCard key={item.title} className="card" variation={index}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </InfoCard>
        ))}
      </section>

      <section className="case-grid">
        {products.map((product, index) => (
          <InfoCard key={product.slug} className="card" variation={index} accent={product.accent}>
            <p className="chip">{product.title}</p>
            <p>{product.positioning}</p>
            <div className="card-actions">
              <Link href={`/products/${product.slug}`} className="btn btn-ghost">
                Read Product Profile
              </Link>
            </div>
          </InfoCard>
        ))}
      </section>

      <InfoCard className="section-block compact" variation={2}>
        <h2>Need a custom architecture?</h2>
        <p>
          We can scope your use case and provide a technical blueprint in a
          short discovery sprint.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Start Discovery
        </Link>
      </InfoCard>
    </div>
  );
}
