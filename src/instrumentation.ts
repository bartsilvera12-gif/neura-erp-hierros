/**
 * Arranque del servidor: reloj que manda las facturas electrónicas a la SET al
 * final del día (ver lib/sifen/envio-diario.ts).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { iniciarEnvioDiarioSifen } = await import("@/lib/sifen/envio-diario");
    iniciarEnvioDiarioSifen();
  } catch (e) {
    console.error("[instrumentation] envío diario SIFEN no arrancó:", e);
  }
}
