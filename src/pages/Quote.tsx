import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, Copy, MessageCircle, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Reveal, SplitHeading, ease } from "../components/motion";
import { Seo } from "../components/Seo";
import { Tilt3D } from "../components/Tilt3D";
import { businessConfig, isWhatsappConfigured, serviceLocations } from "../config/business";
import { buildQuoteMessage, buildQuoteUrl, emptyQuote, validateQuote, type QuoteData, type QuoteErrors } from "../lib/whatsapp";
import { pageSeo } from "../data/seo";

const serviceOptions = [
  "Pintura de interiores",
  "Pintura residencial",
  "Pintura comercial",
  "Pintura de apartamento",
  "Pintura de moradia",
  "Renovação",
  "Outro",
];
const locationOptions = [...serviceLocations.filter((l) => l !== "Vila Real"), "Outra localização"];
const propertyOptions = ["Apartamento", "Moradia", "Espaço comercial", "Escritório", "Outro"];

/** Converte o serviço vindo da página de Serviços (?servico=) numa opção do formulário */
function matchService(param: string | null) {
  if (!param) return "";
  const p = param.toLowerCase();
  const map: [string, string][] = [
    ["interiores", "Pintura de interiores"],
    ["paredes", "Pintura de interiores"],
    ["acabamentos", "Pintura de interiores"],
    ["residencial", "Pintura residencial"],
    ["apartamento", "Pintura de apartamento"],
    ["moradia", "Pintura de moradia"],
    ["escritório", "Pintura comercial"],
    ["lojas", "Pintura comercial"],
    ["comercial", "Pintura comercial"],
    ["renova", "Renovação"],
  ];
  return map.find(([k]) => p.includes(k))?.[1] ?? "";
}

function Field({ id, label, optional, error, hint, children }: { id: string; label: string; optional?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-ink">
        {label}
        {optional ? <span className="text-xs font-normal text-muted">Opcional</span> : <span className="sr-only">(obrigatório)</span>}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-xs text-muted">{hint}</p>}
      <ErrorText id={id} error={error} />
    </div>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <AnimatePresence>
      {error && (
        <motion.p
          id={`${id}-error`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 flex items-center gap-1.5 text-sm text-[#a3452e]"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" /> {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function ChoiceGroup({ name, legend, options, value, onChange, error }: { name: keyof QuoteData; legend: string; options: string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset id={name} aria-describedby={error ? `${name}-error` : undefined} tabIndex={-1} className="outline-none">
      <legend className="text-sm font-semibold text-ink">
        {legend} <span className="sr-only">(obrigatório)</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={`relative cursor-pointer select-none rounded-full border px-4 py-2.5 text-sm transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold ${
                on ? "border-ink bg-ink text-ivory" : error ? "border-[#b4533a]/50 bg-paper" : "border-line bg-paper hover:border-ink/40"
              }`}
            >
              <input type="radio" name={name} value={o} checked={on} onChange={() => onChange(o)} className="sr-only" />
              <span className="inline-flex items-center gap-1.5">
                {on && <Check className="size-3.5 text-gold-light" strokeWidth={3} aria-hidden="true" />}
                {o}
              </span>
            </label>
          );
        })}
      </div>
      <ErrorText id={name} error={error} />
    </fieldset>
  );
}

export default function Quote() {
  const s = pageSeo.quote;
  const [params] = useSearchParams();
  const [data, setData] = useState<QuoteData>(() => ({ ...emptyQuote, service: matchService(params.get("servico")) }));
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const configured = isWhatsappConfigured();

  const set = (k: keyof QuoteData) => (v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    if (submitted) setErrors((e) => ({ ...e, [k]: undefined }));
    setOpened(false);
  };

  // revalida em tempo real depois da primeira tentativa de envio
  useEffect(() => {
    if (submitted) setErrors(validateQuote(data));
  }, [data, submitted]);

  const message = buildQuoteMessage(data);
  const url = buildQuoteUrl(data);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateQuote(data);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      const el = document.getElementById(first);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => (el as HTMLElement | null)?.focus({ preventScroll: true }), 350);
      return;
    }
    if (configured) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    setOpened(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;
  const aria = (k: keyof QuoteData, hint?: boolean) => ({
    id: k,
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : hint ? `${k}-hint` : undefined,
  });

  return (
    <>
      <Seo title={s.title} description={s.description} path={s.path} />
      <section className="pb-10 pt-36 sm:pt-44">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Pedido de orçamento</p>
            </Reveal>
            <SplitHeading as="h1" immediate delay={0.1} text="Conte-nos sobre|o seu *projeto.*" className="display mt-6 text-[clamp(3rem,7.5vw,6.75rem)]" />
          </div>
          <Reveal delay={0.3} className="lg:col-span-4 lg:col-start-9">
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.3, ease, delay: 0.4 }}
              className="mx-auto mb-8 hidden max-w-[19rem] sm:block"
            >
              <Tilt3D max={12}>
                <img
                  src="/images/3d/ferramentas-3d-560.webp"
                  srcSet="/images/3d/ferramentas-3d-560.webp 560w, /images/3d/ferramentas-3d-1000.webp 1000w"
                  sizes="19rem"
                  width={560}
                  height={499}
                  alt="Render 3D de ferramentas de pintura: rolo, lata de tinta dourada, pincel e leque de amostras de cor"
                  className="w-full select-none drop-shadow-[0_24px_30px_rgba(11,27,51,0.2)]"
                  draggable={false}
                />
              </Tilt3D>
            </motion.div>
            <ol className="space-y-3 text-sm text-muted">
              {["Preencha o formulário (2 minutos).", "O WhatsApp abre com a mensagem já preparada.", "Reveja e carregue em Enviar."].map((t, i) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-semibold text-ivory">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="container-x grid gap-10 pb-24 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-10 rounded-[var(--radius-xl3)] border border-line bg-paper/70 p-6 sm:p-10" aria-describedby="privacidade">
            <AnimatePresence>
              {submitted && errorCount > 0 && (
                <motion.div role="alert" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3 rounded-2xl border border-[#b4533a]/30 bg-[#b4533a]/5 p-4 text-sm text-[#8a3a26]">
                  <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
                  {errorCount === 1 ? "Falta corrigir 1 campo antes de continuar." : `Faltam corrigir ${errorCount} campos antes de continuar.`}
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <h2 className="font-display text-2xl">1. Os seus dados</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="name" label="Nome completo" error={errors.name}>
                    <input {...aria("name")} className="field" autoComplete="name" value={data.name} onChange={(e) => set("name")(e.target.value)} placeholder="Ex.: Ana Ferreira" />
                  </Field>
                </div>
                <Field id="phone" label="Número de telefone" error={errors.phone}>
                  <input {...aria("phone")} className="field" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="Ex.: 912 345 678" />
                </Field>
                <Field id="email" label="Email" optional error={errors.email}>
                  <input {...aria("email")} className="field" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => set("email")(e.target.value)} placeholder="nome@exemplo.pt" />
                </Field>
              </div>
            </div>

            <div className="space-y-8 border-t border-line pt-10">
              <h2 className="font-display text-2xl">2. O projeto</h2>
              <ChoiceGroup name="service" legend="Tipo de serviço" options={serviceOptions} value={data.service} onChange={set("service")} error={errors.service} />
              <div>
                <ChoiceGroup name="location" legend="Localização" options={locationOptions} value={data.location} onChange={set("location")} error={errors.location} />
                <AnimatePresence>
                  {data.location === "Outra localização" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                      <div className="pt-4">
                        <Field id="locationOther" label="Qual a localidade?" error={errors.locationOther}>
                          <input {...aria("locationOther")} className="field" value={data.locationOther} onChange={(e) => set("locationOther")(e.target.value)} placeholder="Ex.: Vila Real, Esposende, Póvoa de Varzim…" />
                        </Field>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <ChoiceGroup name="property" legend="Tipo de imóvel" options={propertyOptions} value={data.property} onChange={set("property")} error={errors.property} />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="size" label="Dimensão aproximada" optional hint="Ex.: T2, 90 m², 3 divisões" error={errors.size}>
                  <input {...aria("size", true)} className="field" value={data.size} onChange={(e) => set("size")(e.target.value)} placeholder="Ex.: T3 com cerca de 120 m²" />
                </Field>
                <Field id="date" label="Data pretendida" optional error={errors.date}>
                  <input {...aria("date")} className="field" type="date" min={today} value={data.date} onChange={(e) => set("date")(e.target.value)} />
                </Field>
              </div>
              <Field id="description" label="Descrição detalhada do projeto" error={errors.description} hint="Que divisões ou superfícies? Há fissuras ou humidade? Mudança de cor? Qualquer detalhe ajuda.">
                <textarea
                  {...aria("description", true)}
                  className="field min-h-40 resize-y leading-relaxed"
                  rows={6}
                  value={data.description}
                  onChange={(e) => set("description")(e.target.value)}
                  placeholder="Ex.: Pretendo pintar a sala, dois quartos e o corredor. As paredes têm algumas fissuras pequenas e gostaria de mudar para um tom bege claro."
                />
              </Field>
            </div>

            <div className="border-t border-line pt-8">
              <p id="privacidade" className="flex gap-3 text-sm leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink">Privacidade:</strong> este site não guarda nem envia os seus dados. A informação serve apenas para preparar a
                  mensagem no seu dispositivo — só é enviada à {businessConfig.name} quando carregar em <em>Enviar</em> no WhatsApp. Os dados são usados apenas para
                  responder ao seu pedido de orçamento.
                </span>
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="group inline-flex min-h-14 flex-1 items-center justify-center gap-3 rounded-full bg-ink px-8 text-base font-semibold text-ivory transition-all duration-500 hover:bg-navy active:scale-[0.98]"
                >
                  <MessageCircle className="size-5 text-gold-light transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" />
                  Preparar mensagem no WhatsApp
                </button>
                <button type="button" onClick={copy} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-ink/20 px-6 text-sm font-semibold transition-colors hover:border-ink">
                  {copied ? <Check className="size-4 text-gold-deep" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                  {copied ? "Mensagem copiada" : "Copiar mensagem"}
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {copied ? "Mensagem copiada para a área de transferência." : ""}
              </p>

              <AnimatePresence>
                {opened && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                    className="mt-6 rounded-2xl border border-gold/40 bg-sand/60 p-5 text-sm leading-relaxed"
                  >
                    {configured ? (
                      <>
                        <p className="font-semibold text-ink">A sua mensagem foi preparada no WhatsApp.</p>
                        <p className="mt-1 text-muted">
                          Reveja o texto e carregue em <strong>Enviar</strong> para concluir o pedido. O pedido só fica concluído depois de o enviar.
                          Se o WhatsApp não abriu,{" "}
                          <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
                            abra-o aqui
                          </a>{" "}
                          ou copie a mensagem.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-semibold text-ink">O formulário está correto.</p>
                        <p className="mt-1 text-muted">
                          O número de WhatsApp ainda não está configurado neste site. Copie a mensagem e envie-a pelos contactos disponíveis.
                        </p>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>

        {/* pré-visualização em tempo real */}
        <aside className="lg:col-span-5" aria-label="Pré-visualização da mensagem">
          <div className="sticky top-28">
            <Reveal delay={0.2}>
              <div className="overflow-hidden rounded-[var(--radius-xl3)] bg-ink text-ivory shadow-[var(--shadow-lift)]">
                <div className="flex items-center gap-3 border-b border-ivory/10 px-6 py-4">
                  <span className="grid size-10 place-items-center rounded-full bg-gold/20 font-display text-lg text-gold-light">O</span>
                  <div className="text-sm">
                    <p className="font-semibold">{businessConfig.name}</p>
                    <p className="text-xs text-ivory/55">Pré-visualização da sua mensagem</p>
                  </div>
                </div>
                <div className="max-h-[60vh] overflow-y-auto px-5 py-6">
                  <motion.pre
                    key={message.length > 0 ? "m" : "e"}
                    className="ml-auto max-w-[92%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-ivory px-4 py-3 font-sans text-[0.85rem] leading-relaxed text-ink"
                  >
                    {message}
                  </motion.pre>
                  <p className="mt-3 text-right text-[0.7rem] text-ivory/45">Será enviada apenas quando carregar em Enviar</p>
                </div>
              </div>
            </Reveal>
            {!configured && (
              <p className="mt-4 rounded-2xl border border-dashed border-gold/60 p-4 text-xs leading-relaxed text-muted">
                <strong className="text-ink">Nota para o administrador:</strong> defina o número de WhatsApp em <code>src/config/business.ts</code> (campo <code>whatsappNumber</code>).
              </p>
            )}
          </div>
        </aside>
      </section>
    </>
  );
}
