import { Button } from "../components/Button";
import { Seo } from "../components/Seo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32 pb-20">
      <Seo title="Página não encontrada | Oliver Painting" description="A página que procura não existe." path="/404" noindex />
      <p className="eyebrow">Erro 404</p>
      <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)]">
        Esta parede
        <br />
        <span className="italic text-gold-deep">ainda está em branco.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">A página que procura não existe ou foi movida.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/">Voltar ao início</Button>
        <Button to="/orcamento" variant="ghost">
          Pedir orçamento
        </Button>
      </div>
    </section>
  );
}
