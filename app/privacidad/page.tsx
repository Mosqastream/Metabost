import Link from "next/link";
import { PageShell } from "../_components/page-shell";

const principles = [
  {
    label: "Control",
    title: "Control del usuario",
    text: "Las decisiones importantes deben mantenerse en manos del usuario: que bloquear, durante cuanto tiempo hacerlo y como organizar sus metas personales o academicas.",
  },
  {
    label: "Confianza",
    title: "Privacidad y confianza",
    text: "MetaBoost busca proyectar una experiencia donde la informacion relacionada con habitos, objetivos y progreso se trate con cuidado, claridad y respeto.",
  },
  {
    label: "Transparencia",
    title: "Transparencia progresiva",
    text: "Esta pagina establece la base para comunicar de forma clara futuras politicas de privacidad, terminos de uso y criterios de manejo de informacion.",
  },
];

const commitments = [
  "Explicar con claridad que funciones requieren datos y con que finalidad se utilizarian.",
  "Presentar al usuario una experiencia comprensible, sin mensajes ambiguos sobre privacidad o control.",
  "Preparar una base formal para futuras secciones de contacto, soporte, terminos y tratamiento de informacion.",
];

export default function PrivacidadPage() {
  return (
    <PageShell>
      <section className="privacy-shell">
        <section className="privacy-hero-card">
          <div className="privacy-hero-main">
            <p className="about-eyebrow">Privacidad</p>
            <h1>Una experiencia de enfoque tambien debe transmitir seguridad, control y transparencia.</h1>
            <p className="privacy-lead">
              MetaBoost esta planteado como un proyecto que busca crecer con una
              base responsable: una comunicacion clara sobre el producto, respeto
              por el usuario y una futura estructura legal comprensible.
            </p>

            <div className="privacy-hero-points">
              <span>Control consciente</span>
              <span>Datos tratados con claridad</span>
              <span>Base legal en crecimiento</span>
            </div>
          </div>

          <div className="privacy-hero-side">
            <p className="privacy-side-label">Compromiso inicial</p>
            <p>
              Esta seccion presenta el enfoque con el que MetaBoost busca
              comunicar privacidad y confianza desde sus primeras etapas de
              desarrollo.
            </p>

            <div className="privacy-side-badge">
              Proyecto desarrollado por estudiantes de la UC, Universidad Continental.
            </div>
          </div>
        </section>

        <section className="privacy-section">
          <div className="privacy-section-head">
            <p className="about-eyebrow">Principios de privacidad</p>
            <h2>La finalidad de esta pagina es dejar clara la postura del proyecto</h2>
            <p>
              Aunque MetaBoost siga en crecimiento, esta seccion ayuda a
              presentar una base de confianza para usuarios, aliados o futuros
              interesados.
            </p>
          </div>

          <div className="privacy-grid">
            {principles.map((item) => (
              <article key={item.title} className="privacy-card">
                <p className="privacy-card-label">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="privacy-section">
          <div className="privacy-note-card">
            <div className="privacy-note-copy">
              <p className="about-eyebrow">Lo que esta pagina anticipa</p>
              <h2>Una base legal y comunicacional lista para crecer con el producto.</h2>
              <p>
                La privacidad en MetaBoost no se plantea solo como una seccion
                obligatoria, sino como parte de la confianza general de la
                marca, su interfaz y su relacion con el usuario.
              </p>
            </div>

            <div className="privacy-checklist">
              {commitments.map((item, index) => (
                <div key={item} className="privacy-check-item">
                  <span className="privacy-check-mark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="privacy-footer-card">
          <div>
            <p className="content-highlight-label">Transparencia del proyecto</p>
            <h2>MetaBoost busca combinar una propuesta util con una presentacion responsable y confiable.</h2>
          </div>

          <Link href="/quienes-somos" className="btn-secondary">
            Conocer el proyecto
          </Link>
        </section>
      </section>
    </PageShell>
  );
}
