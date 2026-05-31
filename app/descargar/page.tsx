import Image from "next/image";
import Link from "next/link";
import { PageShell } from "../_components/page-shell";

const platforms = [
  {
    slug: "windows",
    name: "Windows",
    status: "Disponible",
    description:
      "MetaBoost estara disponible para escritorio en Windows, con una experiencia pensada para enfoque, control y seguimiento de metas.",
    action: "Descargar para Windows",
    meta: "Escritorio",
    featured: true,
    available: true,
    iconNode: <WindowsIcon />,
  },
  {
    slug: "linux",
    name: "Linux",
    status: "Proximamente",
    description:
      "La version para Linux llegara en una siguiente etapa, despues del lanzamiento principal para escritorio.",
    action: "Proximamente",
    meta: "Escritorio",
    featured: false,
    available: false,
    iconSrc: "/platforms/linux.png",
  },
  {
    slug: "apple",
    name: "iOS",
    status: "Proximamente",
    description:
      "La expansion a dispositivos moviles contempla una futura adaptacion para iPhone y ecosistema iOS.",
    action: "Proximamente",
    meta: "Movil",
    featured: false,
    available: false,
    iconSrc: "/platforms/apple.webp",
  },
  {
    slug: "android",
    name: "Android",
    status: "Proximamente",
    description:
      "Android tambien forma parte del crecimiento planeado para que MetaBoost ayude a acompanar metas desde cualquier lugar.",
    action: "Proximamente",
    meta: "Movil",
    featured: false,
    available: false,
    iconSrc: "/platforms/android.svg",
  },
];

export default function DescargarPage() {
  return (
    <PageShell>
      <section className="download-shell">
        <section className="download-hero-card">
          <div className="download-hero-main">
            <p className="about-eyebrow">Descargar</p>
            <h1>Elige la plataforma en la que quieres recibir MetaBoost.</h1>
            <p className="download-lead">
              Windows ya se muestra como plataforma disponible. Linux, iOS y
              Android apareceran proximamente como parte del crecimiento de
              MetaBoost.
            </p>
          </div>

          <div className="download-hero-side">
            <p className="download-side-label">Disponibilidad actual</p>
            <p>
              MetaBoost se presenta como una aplicacion de escritorio,
              desarrollada por estudiantes de la UC, Universidad Continental.
            </p>

            <div className="download-side-badges">
              <span>Windows disponible</span>
              <span>Linux proximamente</span>
              <span>Movil en camino</span>
            </div>
          </div>
        </section>

        <section className="download-section">
          <div className="download-section-head">
            <p className="about-eyebrow">Plataformas</p>
            <h2>Disponibilidad por sistema</h2>
            <p>
              Aqui podras visualizar que plataforma esta disponible y cuales
              apareceran mas adelante dentro del crecimiento del proyecto.
            </p>
          </div>

          <div className="download-grid">
            {platforms.map((platform) => (
              <article
                key={platform.name}
                className={`download-card download-card-${platform.slug} ${platform.featured ? "download-card-featured" : ""}`}
              >
                <div className="download-card-top">
                  <div className="download-card-title-wrap">
                    <div
                      className={`download-card-icon download-card-icon-${platform.slug} ${platform.featured ? "download-card-icon-featured" : ""}`}
                    >
                      {platform.iconSrc ? (
                        <Image
                          src={platform.iconSrc}
                          alt={`${platform.name} logo`}
                          width={96}
                          height={96}
                          className={`download-card-logo download-card-logo-${platform.slug}`}
                        />
                      ) : (
                        platform.iconNode
                      )}
                    </div>

                    <div>
                      <p className="download-card-meta">{platform.meta}</p>
                      <p className="download-card-name">{platform.name}</p>
                    </div>
                  </div>

                  <span
                    className={`download-status ${platform.featured ? "download-status-featured" : ""}`}
                  >
                    {platform.status}
                  </span>
                </div>

                <p className="download-card-description">{platform.description}</p>

                <div className="download-card-footer">
                  {platform.available ? (
                    <button type="button" className="download-card-button">
                      {platform.action}
                    </button>
                  ) : (
                    <div className="download-card-action">{platform.action}</div>
                  )}

                  {platform.available ? (
                    <span className="download-card-soon download-card-soon-featured">
                      Descarga disponible pronto
                    </span>
                  ) : (
                    <span className="download-card-soon">Disponible mas adelante</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="download-note-card">
          <div>
            <p className="content-highlight-label">Nota del proyecto</p>
            <h2>Windows figura como la plataforma disponible mientras el proyecto avanza hacia nuevos sistemas.</h2>
            <p>
              Esta seccion ya puede funcionar como base para una descarga real y
              mas adelante conectarse directamente al instalador oficial.
            </p>
          </div>

          <Link href="/" className="btn-secondary">
            Volver al inicio
          </Link>
        </section>
      </section>
    </PageShell>
  );
}

function WindowsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 5.2 10.5 4v7.1H3V5.2Zm8.6-1.37L21 2.5v8.6h-9.4V3.83ZM3 12.9h7.5V20L3 18.8v-5.9Zm8.6 0H21v8.6l-9.4-1.34V12.9Z"
        fill="currentColor"
      />
    </svg>
  );
}
