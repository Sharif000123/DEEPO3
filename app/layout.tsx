import type { Metadata } from "next";
import "./globals.universal.css";
import Link from "next/link";
import { StartupLoader } from "../components/StartupLoader";
import Silk from "../components/Silk";
import TextPressure from "../components/TextPressure";
import GradualBlur from "../components/GradualBlur";
import ClickSpark from "../components/ClickSpark";
import CardNav from "../components/CardNav";
import GlobalScrollStack from "../components/GlobalScrollStack";
import CinematicFooter from "../components/CinematicFooter";

export const metadata: Metadata = {
  title: "DeepO3 | AI-Native Software Solutions",
  description:
    "DeepO3 builds AI-native software solutions for firms and organizations. Combining product thinking, AI systems, and robust engineering."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="site-top">
        <StartupLoader />
        <div className="silk-background" aria-hidden>
          <Silk
            speed={5}
            scale={1}
            color="#7B7481"
            noiseIntensity={1.5}
            rotation={0}
          />
        </div>

        <ClickSpark
          sparkColor="#ffffff"
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
          easing="ease-out"
          extraScale={1}
        >
          <div className="site-chrome">
            <header className="site-header">
              <Link href="/" className="brand-pressure-link" aria-label="DeepO3 Home">
                <div className="brand-pressure-shell">
                  <TextPressure
                    text="DeepO3"
                    flex={false}
                    alpha={false}
                    stroke={false}
                    width={false}
                    weight
                    italic
                    textColor="#ffffff"
                    strokeColor="#5227FF"
                    // minFontSize={10}
                    className="site-brand-pressure"
                  />
                </div>
              </Link>

              <CardNav
                items={[
                  {
                    label: "About",
                    bgColor: "#1B1722",
                    textColor: "#fff",
                    links: [
                      { label: "Company", ariaLabel: "About Company", href: "/solutions" },
                      { label: "Careers", ariaLabel: "About Careers", href: "/contact" }
                    ]
                  },
                  {
                    label: "Projects",
                    bgColor: "#2F293A",
                    textColor: "#fff",
                    links: [
                      { label: "Product Suite", ariaLabel: "DeepO3 Product Suite", href: "/products" },
                      { label: "DocUp", ariaLabel: "DocUp Product", href: "/products/docup" },
                      { label: "BuergerBot", ariaLabel: "BuergerBot Product", href: "/products/buergerbot" },
                      { label: "TradingAgents", ariaLabel: "TradingAgents Product", href: "/products/tradingagents" }
                    ]
                  },
                  {
                    label: "Contact",
                    bgColor: "#2F293A",
                    textColor: "#fff",
                    links: [
                      { label: "Email", ariaLabel: "Email us", href: "mailto:contact@deepo3.com" },
                      { label: "LinkedIn", ariaLabel: "LinkedIn", href: "https://linkedin.com" }
                    ]
                  }
                ]}
                baseColor="#fff"
                menuColor="#0c0f16"
                buttonBgColor="#111"
                buttonTextColor="#fff"
                ease="power3.out"
                theme="dark"
                className="site-card-nav"
              />
            </header>

            <div className="main-content-shell">
              <main>{children}</main>
            </div>

            <GlobalScrollStack />
            <CinematicFooter />

            <GradualBlur
              target="page"
              preset="footer"
              position="bottom"
              height="4rem"
              strength={3.8}
              divCount={12}
              curve="linear"
              exponential
              opacity={1}
              className="site-bottom-gradual-blur"
            />
          </div>
        </ClickSpark>
      </body>
    </html>
  );
}
