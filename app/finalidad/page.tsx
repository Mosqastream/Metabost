import Link from "next/link";
import { PageShell } from "../_components/page-shell";

const pillars = [
  {
    index: "01",
    title: "Bloqueo firme de distracciones",
    text: "Permite bloquear aplicaciones, paginas web y navegadores que interrumpen una sesion de estudio o trabajo, manteniendo el enfoque en lo importante.",
  },
  {
    index: "02",
    title: "Enfoque guiado en tareas reales",
    text: "Ayuda a centrar la atencion en tareas, archivos o herramientas necesarias para avanzar con claridad durante cada jornada.",
  },
  {
    index: "03",
    title: "Seguimiento de metas",
    text: "Organiza objetivos personales o academicos y permite visualizar progreso, constancia y logros alcanzados a lo largo del tiempo.",
  },
  {
    index: "04",
    title: "Motivacion constante",
    text: "Integra mensajes de impulso, recordatorios y pequenos refuerzos visuales para sostener el habito y evitar recaidas en la procrastinacion.",
  },
  {
    index: "05",
    title: "Componente social",
    text: "Incorpora una propuesta tipo red social para compartir metas, registrar avances y conectar con otras personas que buscan mejorar su disciplina.",
  },
];

const flow = [
  {
    step: "01",
    title: "Definir el objetivo",
    text: "El usuario establece una meta, selecciona en que desea enfocarse y decide que distracciones deben quedar fuera durante ese tiempo.",
  },
  {
    step: "02",
    title: "Activar el bloqueo y trabajar",
    text: "La aplicacion protege la sesion de enfoque mientras la persona estudia o trabaja, reduciendo interrupciones y ayudando a sostener el ritmo.",
  },
  {
    step: "03",
    title: "Registrar avance y mantener constancia",
    text: "Al finalizar, MetaBoost permite revisar progreso, reforzar el habito y proyectar el siguiente paso para mantener continuidad.",
  },
];

export default function FinalidadPage() {
  return (
    <PageShell>
      <section className="purpose-shell">
        <section className="purpose-hero-card">
          <div className="purpose-hero-main">
            <p className="about-eyebrow">Finalidad</p>
            <h1>Una plataforma creada para reducir la procrastinacion y convertir intenciones en progreso real.</h1>
            <p className="purpose-lead">
              MetaBoost busca ayudar a estudiantes y personas con metas claras a
              concentrarse mejor, bloquear distracciones y sostener habitos de
              avance con una experiencia util, motivadora y facil de entender.
            </p>
          </div>

          <div className="purpose-hero-side">
            <p className="purpose-summary-label">Enfoque del proyecto</p>
            <p>
              Desarrollado por estudiantes de la UC, Universidad Continental,
              MetaBoost plantea una solucion digital orientada a enfoque,
              disciplina, progreso visible y constancia diaria.
            </p>

            <div className="purpose-side-points">
              <span>Control de distracciones</span>
              <span>Metas con seguimiento</span>
              <span>Motivacion y constancia</span>
            </div>
          </div>
        </section>

        <section className="purpose-section">
          <div className="purpose-section-head">
            <p className="about-eyebrow">Funciones principales</p>
            <h2>Lo que MetaBoost busca ofrecer al usuario</h2>
            <p>
              La finalidad del proyecto no se limita a bloquear contenido. Su
              propuesta combina control, organizacion, motivacion y seguimiento
              para construir sesiones de trabajo mas efectivas.
            </p>
          </div>

          <div className="purpose-feature-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="purpose-feature-card">
                <span className="purpose-feature-index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="purpose-section">
          <div className="purpose-section-head">
            <p className="about-eyebrow">Experiencia de uso</p>
            <h2>Como se traduce la finalidad en una experiencia practica</h2>
            <p>
              Cada parte del producto esta pensada para acompanar el proceso de
              enfoque desde el inicio de una meta hasta el registro del avance.
            </p>
          </div>

          <div className="purpose-flow-grid">
            {flow.map((item) => (
              <article key={item.step} className="purpose-flow-card">
                <span className="purpose-flow-step">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="purpose-highlight">
          <div>
            <p className="content-highlight-label">Vision del proyecto</p>
            <h2>MetaBoost quiere ser una herramienta de apoyo real para estudiar, trabajar y cumplir metas con mayor disciplina.</h2>
            <p>
              La propuesta combina tecnologia de bloqueo, seguimiento personal y
              una identidad motivacional que busca acompanar al usuario todos
              los dias.
            </p>
          </div>

          <Link href="/descargar" className="btn-primary">
            Descargar app
          </Link>
        </section>
      </section>
    </PageShell>
  );
}
