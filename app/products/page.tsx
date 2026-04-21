import Link from "next/link";
import InfoCard from "../../components/InfoCard";
import { products } from "../../lib/products";

export default function ProductsPage() {
  return (
    <div className="page-shell">
      <section className="glass section-block">
        <p className="eyebrow">Product Suite</p>
        <h1>Proof of execution across complex enterprise software patterns.</h1>
        <p className="lead">
          These flagship products represent how DeepO3 approaches architecture,
          UX quality, and operational reliability in production-grade systems.
        </p>
      </section>

      <section className="case-grid">
        {products.map((product, index) => (
          <InfoCard key={product.slug} className="card" variation={index} accent={product.accent}>
            <p className="chip">{product.status}</p>
            <h2>{product.title}</h2>
            <p>{product.summary}</p>
            <ul className="mini-list">
              {product.features.slice(0, 2).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="card-actions">
              <Link href={`/products/${product.slug}`} className="btn btn-ghost">
                View Details
              </Link>
            </div>
          </InfoCard>
        ))}
      </section>

      <InfoCard className="section-block compact" variation={2}>
        <h2>Need a solution with similar depth?</h2>
        <p>
          We can map your requirements to a pragmatic rollout plan, including
          architecture, delivery milestones, and operational safeguards.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Start a Product Discussion
        </Link>
      </InfoCard>
    </div>
  );
}

