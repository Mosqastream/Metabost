import Link from "next/link";
import { PageShell } from "../_components/page-shell";

const leadership = [
  {
    role: "Director General",
    name: "Shlomit C.",
    description:
      "Responsable de la direccion general del proyecto y de la vision institucional de MetaBoost.",
  },
  {
    role: "Desarrollo de Software",
    name: "Cristofer T.",
    description:
      "Encargado del desarrollo tecnico de la plataforma y de la implementacion funcional del producto.",
  },
  {
    role: "Marketing y Ventas",
    name: "Niver C.",
    description:
      "Responsable de la comunicacion comercial, posicionamiento de la marca y estrategia de crecimiento.",
  },
  {
    role: "Product Owner",
    name: "Jouls Y.",
    description:
      "Responsable de priorizar el producto, definir necesidades del usuario y alinear la experiencia general.",
  },
];

const institutionalBlocks = [
  {
    title: "Sobre la pagina",
    text: "La seccion Quienes somos presenta informacion institucional y referencial sobre las personas responsables del proyecto, su finalidad y el marco general con el que se comunica MetaBoost.",
  },
  {
    title: "Objetivo del proyecto",
    text: "MetaBoost fue concebido para ayudar a estudiantes y personas con metas concretas a reducir la procrastinacion, bloquear distracciones y mantener constancia en su progreso diario.",
  },
  {
    title: "Enfoque de presentacion",
    text: "Esta pagina busca ofrecer una presentacion seria, clara y elegante del equipo creador, mostrando responsabilidad, proposito y una identidad profesional para la marca.",
  },
];

export default function QuienesSomosPage() {
  return (
    <PageShell>
      <section className="about-shell">
        <section className="about-hero-card">
          <div className="about-hero-copy">
            <p className="about-eyebrow">Quienes somos</p>
            <h1>Informacion institucional de MetaBoost</h1>
            <p className="about-hero-lead">
              MetaBoost es una propuesta digital desarrollada por estudiantes de
              la UC, Universidad Continental, orientada a mejorar el enfoque,
              reducir distracciones y apoyar el cumplimiento de metas mediante
              herramientas de bloqueo, seguimiento y motivacion.
            </p>
          </div>

          <div className="about-hero-side">
            <p className="about-side-label">Presentacion institucional</p>
            <p>
              Esta seccion resume quienes impulsan el proyecto, con que objetivo
              fue creado y bajo que enfoque se presenta de manera formal ante
              usuarios, aliados o futuros interesados, dejando constancia de su
              origen academico e institucional.
            </p>

            <div className="about-side-list">
              <span className="about-side-item">Equipo creador identificado</span>
              <span className="about-side-item">Objetivo del producto definido</span>
              <span className="about-side-item">Comunicacion clara y responsable</span>
            </div>
          </div>
        </section>

        <section className="about-info-section">
          <div className="about-section-head">
            <p className="about-eyebrow">Marco general</p>
            <h2>Base informativa e institucional</h2>
          </div>

          <div className="about-info-grid">
            {institutionalBlocks.map((block) => (
              <article key={block.title} className="about-info-card">
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-team-section">
          <div className="about-section-head">
            <p className="about-eyebrow">Equipo responsable</p>
            <h2>Directorio de responsables del proyecto</h2>
            <p>
              A continuacion se presenta la relacion de cargos y responsables
              principales vinculados al desarrollo y direccion de MetaBoost.
              Este proyecto fue impulsado por estudiantes de la UC, Universidad
              Continental.
            </p>
          </div>

          <div className="about-team-grid">
            {leadership.map((member) => (
              <article key={member.role} className="about-team-card">
                <p className="about-team-role">{member.role}</p>
                <h3>{member.name}</h3>
                <p>{member.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-legal-note">
          <div>
            <p className="about-eyebrow">Nota institucional</p>
            <h2>Una presentacion orientada a transparencia, autoria y responsabilidad.</h2>
            <p>
              El contenido de esta pagina cumple una funcion informativa sobre la
              autoria y el enfoque del proyecto. MetaBoost ha sido concebido y
              desarrollado por estudiantes de la UC, Universidad Continental, y
              puede complementarse mas adelante con terminos, contacto oficial y
              politica de privacidad.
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
