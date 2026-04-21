import Link from "next/link";
import InfoCard from "../../components/InfoCard";
import { products } from "../../lib/products";

export default function CaseStudiesPage() {
  return (
    <div className="page-shell">
      <section className="glass section-block">
        <p className="eyebrow">Case Studies</p>
        <h1>Built for real-world complexity.</h1>
        <p className="lead">
          A selection of systems DeepO3 has launched or is actively developing.
        </p>
      </section>

      <section className="case-list">
        {products.map((product, index) => (
          <InfoCard key={product.slug} className="case-item" variation={index} accent={product.accent}>
            <p className="chip">{product.status}</p>
            <h2>{product.title}</h2>
            <p>{product.summary}</p>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="card-actions">
              <Link href={`/products/${product.slug}`} className="btn btn-ghost">
                Open Case Details
              </Link>
            </div>
          </InfoCard>
        ))}
      </section>
    </div>
  );
}
