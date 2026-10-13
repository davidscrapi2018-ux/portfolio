import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DownloadIcon } from "@/components/icons";
import { contact } from "@/data/contact";

export const metadata: Metadata = { title: "Currículum" };

export default function CurriculumPage() {
  return (
    <PageShell eyebrow="CURRÍCULUM" title="Currículum" subtitle="DOCUMENTO // FORMATO PDF">
      {contact.cvUrl ? (
        <a href={contact.cvUrl} download className="button">
          <DownloadIcon className="button-icon" />
          Descargar CV
        </a>
      ) : (
        <p className="pending">
          {"> CARGANDO_DOCUMENTO..."}
          <br />
          Próximamente disponible para descarga.
        </p>
      )}
    </PageShell>
  );
}
