export const Templates = (() => {
  const Home = () => /*html*/`
    <section class="section container hero">
      <div>
        <div class="kicker">Transparência e Impacto</div>
        <h1>Conectamos ONGs, doadores e voluntários</h1>
        <p class="lead">Fortalecemos iniciativas sociais com tecnologia — captação de recursos, engajamento e divulgação de projetos.</p>
        <div class="flex mt-16">
          <a class="btn btn--indigo" href="#/projetos">Ver Projetos</a>
          <a class="btn btn--orange" href="#/cadastro">Quero Participar</a>
        </div>
      </div>
      <div class="hero-media">
        <img src="./assets/hero.svg" alt="Conecte ONGs a Voluntários">
      </div>
    </section>
    <section class="section section--band">
      <div class="container flex flex-between flex-wrap">
        <div>
          <div class="kicker">Resultados</div>
          <h3>Painéis públicos de impacto</h3>
          <p class="lead">Acompanhe metas, doações e voluntariado em tempo real.</p>
        </div>
        <div class="flex" style="gap:12px">
          <a class="btn btn--indigo" href="#/projetos">Projetos</a>
          <a class="btn btn--cyan" href="#/cadastro">Cadastre-se</a>
        </div>
      </div>
    </section>
  `;

  const ProjetoCard = (p) => /*html*/`
    <article class="card col-12 md:col-6 lg:col-4">
      <h3 class="card-title">${p.titulo}</h3>
      <p class="card-meta">${p.local} • ${p.ano}</p>
      <p>${p.desc}</p>
      <div class="badges mt-8">
        ${p.tags.map(t => `<span class="badge badge--${t.color}">${t.label}</span>`).join("")}
      </div>
      <div class="mt-16">
        <a href="#/cadastro" class="btn btn--secondary">Quero ajudar</a>
      </div>
    </article>
  `;

  const Projetos = (lista) => /*html*/`
    <section class="section container">
      <h2>Projetos em destaque</h2>
      <div class="grid-12 mt-16">
        ${lista.map(ProjetoCard).join("")}
      </div>
    </section>
  `;

  const Cadastro = () => /*html*/`
    <section class="section container surface">
      <h2 class="mb-16">Cadastro de Voluntários</h2>
      <form id="cadastroForm" class="form" novalidate>
        <div class="row">
          <label class="label">Nome completo
            <input class="input" id="nome" name="nome" required placeholder="Seu nome">
          </label>
          <label class="label">E-mail
            <input class="input" id="email" name="email" type="email" required placeholder="voce@email.com" autocomplete="email">
            <div class="hint">Usaremos para contato.</div>
          </label>
        </div>

        <div class="row">
          <label class="label">Telefone
            <input class="input" id="telefone" name="telefone" required placeholder="(00) 00000-0000" inputmode="tel" autocomplete="tel">
          </label>
          <label class="label">CPF
            <input class="input" id="cpf" name="cpf" required placeholder="000.000.000-00" inputmode="numeric">
            <div class="hint">Verificaremos os dígitos do CPF.</div>
          </label>
        </div>

        <div class="row">
          <label class="label">Data de Nascimento
            <input class="input" id="nascimento" name="nascimento" type="date" required>
            <div class="hint">Mínimo 16 anos.</div>
          </label>
          <label class="label">Estado
            <select class="select" id="estado" name="estado" required>
              <option value="">Selecione</option>
              <option value="MG">MG</option>
              <option value="SP">SP</option>
              <option value="RJ">RJ</option>
              <option value="ES">ES</option>
              <option value="BA">BA</option>
            </select>
          </label>
        </div>

        <label class="label">Mensagem
          <textarea class="textarea" id="mensagem" name="mensagem" rows="3"></textarea>
        </label>

        <div class="form-actions">
          <button class="btn btn--indigo" type="submit">Enviar cadastro</button>
          <button class="btn btn--ghost" type="reset">Limpar</button>
        </div>

        <div id="formFeedback" class="mt-16"></div>
      </form>
    </section>

    <!-- Modal de confirmação -->
    <div class="modal-backdrop" id="modal">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal-header">
          <h3 id="modalTitle">Confirmação</h3>
          <button class="btn btn--ghost" data-close>✕</button>
        </div>
        <div class="modal-body">Seu cadastro foi enviado com sucesso.</div>
        <div class="modal-footer">
          <button class="btn btn--secondary" data-close>Ok, obrigado!</button>
        </div>
      </div>
    </div>
  `;

  return { Home, Projetos, Cadastro };
})();