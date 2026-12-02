"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

/**
 * Muestra el artículo sobre el portfolio. Al cerrarse (Esc, clic afuera o botón) vuelve atrás
 * en el historial, así la URL y el modal siempre quedan sincronizados.
 */
export function ArticleModal({ children, fullPageHref }: { children: ReactNode; fullPageHref: string }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Artículo"
      onClose={() => router.back()}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#070708] text-slate-200 backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:m-auto sm:h-[min(92dvh,960px)] sm:w-[min(94vw,820px)] sm:rounded-3xl sm:border sm:border-white/10 sm:shadow-2xl"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#070708]/90 px-5 py-3 backdrop-blur-md sm:px-8">
        {/* Enlace normal (no Link) para forzar la carga completa de la página y evitar re-interceptar. */}
        <a href={fullPageHref} className="text-sm text-slate-400 hover:text-white transition-colors">
          Abrir en página completa
        </a>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cerrar artículo"
          className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      </div>
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">{children}</div>
    </dialog>
  );
}
