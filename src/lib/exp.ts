/** Liga o código de um experimento a cada caixa dele na página. */
export function montar(id: string, fn: (caixa: HTMLElement, q: <T extends HTMLElement = HTMLElement>(s: string) => T, valor: (nome: string) => string) => void) {
  document.querySelectorAll<HTMLElement>(`[data-exp="${id}"]`).forEach((c) => {
    fn(c, (s) => c.querySelector(s)!, (n) => (c.querySelector<HTMLInputElement>(`input[name^="${n}"]:checked`) ?? c.querySelector<HTMLInputElement>(`input[name^="${n}"]`)!).value);
  });
}
export const numero = (n: number, casas = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
