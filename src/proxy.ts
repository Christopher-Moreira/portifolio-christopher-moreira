import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, locales } from "@/content/types";

// Redireciona "/" para /pt ou /en: escolha salva no cookie > idioma do navegador > padrão.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasPrefix) return;

  const saved = request.cookies.get("lang")?.value;
  let locale = saved && hasLocale(saved) ? saved : undefined;

  if (!locale) {
    const accept = request.headers.get("accept-language") ?? "";
    const preferred = accept
      .split(",")
      .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase())
      .find((code) => hasLocale(code));
    locale = preferred && hasLocale(preferred) ? preferred : defaultLocale;
  }

  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Ignora internos do Next e arquivos estáticos (qualquer caminho com ponto).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
