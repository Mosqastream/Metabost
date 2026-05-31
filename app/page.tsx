import Link from "next/link";
import Image from "next/image";
import { PageShell } from "./_components/page-shell";

const avatars = [
  "https://i.pravatar.cc/96?img=12",
  "https://i.pravatar.cc/96?img=32",
  "https://i.pravatar.cc/96?img=47",
  "https://i.pravatar.cc/96?img=56",
  "https://i.pravatar.cc/96?img=68",
];

const features = [
  {
    title: "Bloqueo de distracciones",
    description: "Evita paginas y aplicaciones que te distraen mientras trabajas.",
    icon: <LockIcon />,
  },
  {
    title: "Seguimiento de metas",
    description: "Visualiza tu progreso y manten el enfoque en lo que importa.",
    icon: <TargetIcon />,
  },
  {
    title: "Motivacion constante",
    description: "Recibe mensajes y recordatorios que te impulsan a seguir.",
    icon: <BoltIcon />,
  },
];

export default function Home() {
  return (
    <PageShell>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="desktop-copy">Organiza. Enfocate. Logra mas.</span>
            <span className="mobile-copy">Primero disponible para PC.</span>
            <SparklesIcon />
          </div>

          <h1 className="hero-title">
            <span>Alcanza tu mejor version,</span>
            <span className="text-gradient">un habito a la vez.</span>
          </h1>

          <p className="hero-description">
            MetaBoost te ayuda a bloquear distracciones, seguir tus metas y
            mantenerte motivado todos los dias.
          </p>

          <p className="mobile-launch-note">
            La primera version saldra para PC. La edicion movil llegara mas
            adelante.
          </p>

          <div className="hero-actions">
            <Link href="/descargar" className="btn-primary hero-cta">
              <span>Descargar gratis</span>
              <DownloadIcon />
            </Link>

            <Link href="/quienes-somos" className="btn-secondary hero-cta-secondary">
              Conocer mas
            </Link>
          </div>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-text">
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="social-proof">
          <p className="social-proof-label">
            Con la confianza de estudiantes y desarrolladores
          </p>

          <div className="social-proof-row">
            <div className="avatar-stack" aria-hidden="true">
              {avatars.map((avatar, index) => (
                <Image
                  key={avatar}
                  src={avatar}
                  alt=""
                  width={96}
                  height={96}
                  className="avatar-image"
                  style={{ zIndex: avatars.length - index }}
                />
              ))}
            </div>

            <div className="rating-row" aria-label="Calificacion promedio de 4.9 sobre 5">
              <StarsIcon />
              <span>4.9/5</span>
            </div>
          </div>

          <p className="social-proof-caption">Mas de 2.000 usuarios activos</p>
        </div>
      </section>
    </PageShell>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M10.667 14v-2.667a5.333 5.333 0 0 1 10.666 0V14m-9.333 0h8a2.667 2.667 0 0 1 2.667 2.667v8A2.667 2.667 0 0 1 20 27.333h-8a2.667 2.667 0 0 1-2.667-2.666v-8A2.667 2.667 0 0 1 12 14Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M26.667 5.333 18 14m2.667-8a10.667 10.667 0 1 0 5.333 9.237M21.333 10.667A6.667 6.667 0 1 0 22.667 16"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M18.48 4 8 18.293h6.133L13.52 28 24 13.707h-6.133L18.48 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SparklesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="sparkle-icon" aria-hidden="true">
      <path
        d="m12 3 1.15 3.35L16.5 7.5l-3.35 1.15L12 12l-1.15-3.35L7.5 7.5l3.35-1.15L12 3Zm6 9 .7 2.05L20.75 15l-2.05.7L18 17.75l-.7-2.05L15.25 15l2.05-.95L18 12Zm-9 4 .85 2.4L12.25 20l-2.4.85L9 23.25l-.85-2.4L5.75 20l2.4-.85L9 16Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="arrow-icon" aria-hidden="true">
      <path
        d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function StarsIcon() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20">
          <path
            d="m10 2.4 2.06 4.19 4.63.67-3.35 3.27.79 4.62L10 13l-4.13 2.15.79-4.62L3.31 7.26l4.63-.67L10 2.4Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}
