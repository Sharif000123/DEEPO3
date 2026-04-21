import InfoCard from "../../components/InfoCard";

export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className="glass section-block">
        <p className="eyebrow">Contact</p>
        <h1>Let us design your next intelligent system.</h1>
        <p className="lead">
          Tell us your challenge and we will respond with a practical build
          path.
        </p>
      </section>

      <InfoCard className="section-block compact" variation={1}>
        <form className="contact-form">
          <div className="row">
            <label>
              Full name
              <input type="text" name="name" placeholder="Your name" />
            </label>
            <label>
              Work email
              <input type="email" name="email" placeholder="you@company.com" />
            </label>
          </div>

          <label>
            Company
            <input type="text" name="company" placeholder="Organization" />
          </label>

          <label>
            Project brief
            <textarea
              name="brief"
              rows={6}
              placeholder="What are you trying to build?"
            />
          </label>

          <button type="submit" className="btn btn-primary">
            Send Inquiry
          </button>
        </form>
      </InfoCard>
    </div>
  );
}
