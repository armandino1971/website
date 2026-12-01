import { ArrowLeft } from 'lucide-react';
import { AppView, Language } from '../types';

interface PrivacyViewProps {
  lang: Language;
  onNavigate: (view: AppView) => void;
}

export function PrivacyView({ lang, onNavigate }: PrivacyViewProps) {
  const isFr = lang === 'fr';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-opex-orange transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isFr ? 'Retour à l’accueil' : 'Voltar à página inicial'}</span>
        </button>
      </div>

      {isFr ? (
        <>
          <div className="bg-opex-bg border border-slate-200 rounded-xl p-5 sm:p-6 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3">
            <p className="font-semibold text-opex-dark">
              Protection des données personnelles (RGPD) &amp; Mentions Légales — Version française
            </p>
            <p>
              Conformément au Règlement Général sur la Protection des Données (UE 2016/679) applicable en France, au Portugal et dans l’Union européenne, l’ensemble de la politique de confidentialité et des mentions légales d’OpEx Lean (siège établi au Portugal, droit portugais applicable) est détaillé ci-dessous.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
              <a href="#privacidade-sec" className="text-opex-dark hover:text-opex-orange underline underline-offset-4">
                1. Politique de Confidentialité (RGPD) ↓
              </a>
              <a href="#mencoes-sec" className="text-opex-dark hover:text-opex-orange underline underline-offset-4">
                2. Mentions Légales ↓
              </a>
            </div>
          </div>

          <section id="privacidade-sec" className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 space-y-8 scroll-mt-20">
            <div className="border-b border-slate-200 pb-6">
              <p className="text-opex-orange font-semibold text-xs uppercase tracking-wider">
                Conforme RGPD (UE 2016/679) &amp; Loi portugaise n.º 46/2021
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-1">
                Politique de Confidentialité
              </h1>
              <p className="text-xs text-slate-500 mt-2">Dernière mise à jour : 28/11/2026</p>
            </div>

            <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">1. Responsable du traitement des données</h2>
                <p>Les données personnelles collectées sur ce site sont traitées par :</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Nom :</strong> Armandino Seixas — OpEx Lean</li>
                  <li><strong>NIF (Portugal) :</strong> 233429492</li>
                  <li><strong>Adresse :</strong> Rua Dr. Manuel Rodrigues, n.º 3, 2.º Dto., 2760-048 Caxias, Portugal</li>
                  <li><strong>E-mail :</strong> geral@opex-lean.eu</li>
                  <li><strong>Téléphone / WhatsApp :</strong> +351 912 771 681</li>
                </ul>
                <p className="mt-2">
                  Armandino Seixas agit en qualité de Responsable du Traitement au sens du Règlement Général sur la Protection des Données (RGPD).
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">2. Données personnelles collectées</h2>
                <p>Nous traitons uniquement les données que vous saisissez volontairement dans le formulaire de prise de contact :</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Nom et prénom</li>
                  <li>Adresse e-mail professionnelle</li>
                  <li>Numéro de téléphone / WhatsApp</li>
                  <li>Secteur / Organisation, localisation, effectif et créneau souhaité</li>
                  <li>Message ou synthèse de diagnostic transmise volontairement</li>
                </ul>
                <p className="mt-2 italic text-xs text-slate-500">
                  (Aucune donnée sensible au sens de l’article 9 du RGPD n’est collectée.)
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">3. Finalités du traitement</h2>
                <p>Vos données sont utilisées exclusivement pour :</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Planifier l’échange exécutif de 20 minutes ou répondre à votre demande d’information</li>
                  <li>Établir une proposition d’accompagnement ou de diagnostic terrain sur demande</li>
                  <li>Assurer le suivi commercial et contractuel de la mission</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">4. Base juridique</h2>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Consentement explicite lors de l’envoi du formulaire</li>
                  <li>Exécution de mesures précontractuelles (article 6.1.b du RGPD)</li>
                  <li>Intérêt légitime dans la gestion des demandes professionnelles B2B (article 6.1.f du RGPD)</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">5. Durée de conservation</h2>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Contacts professionnels :</strong> jusqu’à 24 mois après le dernier échange actif.</li>
                  <li><strong>Propositions non retenues :</strong> jusqu’à 12 mois.</li>
                  <li><strong>Dossiers clients facturés :</strong> durée légale comptable et fiscale (5 à 10 ans selon obligation applicable).</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">6. Destinataires et sous-traitants</h2>
                <p>
                  Vos données ne sont jamais vendues ni cédées à des tiers à des fins publicitaires. Elles ne sont accessibles qu’au responsable du traitement et, le cas échéant, aux prestataires techniques strictement nécessaires à la délivrance de l’e-mail ou de l’hébergement sous clauses conformes à l’article 28 du RGPD.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">7. Vos droits RGPD</h2>
                <p>
                  Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour exercer ces droits, écrivez à : <strong>geral@opex-lean.eu</strong>.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">8. Droit de réclamation</h2>
                <p>
                  Si vous estimez que le traitement de vos données porte atteinte au RGPD, vous pouvez introduire une réclamation auprès de l’autorité compétente (en France la <strong>CNIL</strong> — www.cnil.fr, ou au Portugal la <strong>CNPD</strong> — www.cnpd.pt).
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">9. Cookies &amp; Stockage local</h2>
                <p>
                  Ce site utilise exclusivement le stockage technique local strictement nécessaire à son fonctionnement (mémorisation de la langue FR/PT, choix de consentement et sauvegarde locale de votre autodiagnostic Radar 1–9 sur votre appareil). Aucun traceur publicitaire ou tiers n’est déposé.
                </p>
              </div>
            </div>
          </section>

          <section id="mencoes-sec" className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 space-y-8 scroll-mt-20">
            <div className="border-b border-slate-200 pb-6">
              <p className="text-opex-orange font-semibold text-xs uppercase tracking-wider">
                Décret-Loi PT n.º 111/2018 &amp; Loi n.º 7/2004 · Droit de l’Union européenne
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-1">
                Mentions Légales
              </h2>
              <p className="text-xs text-slate-500 mt-2">Dernière mise à jour : 28/11/2026</p>
            </div>

            <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">1. Éditeur du site</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Dirigeant / Éditeur :</strong> Armandino Seixas — OpEx Lean</li>
                  <li><strong>NIF (Portugal) :</strong> 233429492</li>
                  <li><strong>Siège :</strong> Rua Dr. Manuel Rodrigues, n.º 3, 2.º Dto., 2760-048 Caxias, Portugal</li>
                  <li><strong>Téléphone / WhatsApp :</strong> +351 912 771 681</li>
                  <li><strong>E-mail :</strong> geral@opex-lean.eu</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">2. Activité professionnelle</h3>
                <p>
                  Conseil opérationnel en amélioration de la performance, Lean Management, Supply Chain, Lean Services, direction de transition et formation terrain pour les entreprises industrielles, logistiques et de services dans l’espace francophone et lusophone (France, Portugal, Belgique, Maroc, Tunisie, Brésil, Angola, Mozambique) ainsi qu’à l’international sur demande.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">3. Propriété intellectuelle</h3>
                <p>
                  L’ensemble des contenus présents sur ce site (textes, visuels, logos, calculateurs, outils et structuration des 9 principes) est la propriété exclusive d’Armandino Seixas. Toute reproduction totale ou partielle sans autorisation écrite préalable est interdite.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">4. Responsabilité</h3>
                <p>
                  Les résultats présentés dans les études de cas (strictement anonymisées) et les estimations du simulateur ROI sont fournis à titre indicatif et varient selon le périmètre et le contexte opérationnel de chaque entreprise.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">5. Droit applicable et juridiction</h3>
                <p>
                  Les présentes mentions légales sont régies par le droit portugais. Pour tout litige entre professionnels relatif à l’utilisation du site, compétence exclusive est attribuée aux tribunaux de la circonscription de Lisbonne (Portugal).
                </p>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section id="privacidade-sec" className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 space-y-8 scroll-mt-20">
            <div className="border-b border-slate-200 pb-6">
              <p className="text-opex-orange font-semibold text-xs uppercase tracking-wider">
                Conforme RGPD e Lei n.º 46/2021
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-1">
                Política de Privacidade
              </h1>
              <p className="text-xs text-slate-500 mt-2">Data da última atualização: 28/11/2026</p>
            </div>

            <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">1. Quem é o responsável pelo tratamento dos seus dados?</h2>
                <p>Os dados pessoais recolhidos neste site são tratados por:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Nome:</strong> Armandino Seixas — OpEx Lean</li>
                  <li><strong>NIF:</strong> 233429492</li>
                  <li><strong>Endereço:</strong> Rua Dr. Manuel Rodrigues, n.º 3, 2.º Dto., 2760-048 Caxias, Portugal</li>
                  <li><strong>E-mail:</strong> geral@opex-lean.eu</li>
                  <li><strong>Telefone / WhatsApp:</strong> +351 912 771 681</li>
                </ul>
                <p className="mt-2">
                  Este responsável atua na qualidade de Responsável pelo Tratamento, ao abrigo do Regulamento Geral sobre a Proteção de Dados (RGPD).
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">2. Que dados pessoais recolhemos?</h2>
                <p>Podemos tratar os seguintes dados, apenas quando fornecidos voluntariamente por si:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Nome completo</li>
                  <li>Endereço de e-mail profissional</li>
                  <li>Número de telefone / WhatsApp</li>
                  <li>Setor / Organização, localização, equipa e preferência de horário</li>
                  <li>Mensagem ou pedido de contacto</li>
                </ul>
                <p className="mt-2 italic text-xs text-slate-500">
                  (Não recolhemos dados sensíveis, como origem étnica, opiniões políticas, saúde, etc.)
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">3. Para que fins utilizamos os seus dados?</h2>
                <p>Os seus dados são tratados exclusivamente para as seguintes finalidades:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Agendar a conversa executiva de 20 minutos ou responder a pedidos de contacto</li>
                  <li>Enviar propostas comerciais ou de diagnóstico (se solicitado)</li>
                  <li>Gerir pedidos de diagnóstico operacional</li>
                  <li>Enviar comunicações profissionais (apenas com consentimento expresso)</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">4. Qual a base jurídica para o tratamento?</h2>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Consentimento explícito do utilizador</li>
                  <li>Execução de medidas pré-contratuais (ex: contacto para orçamento ou diagnóstico) – art. 6.º, n.º 1, alínea b) do RGPD</li>
                  <li>Interesse legítimo na gestão de contactos profissionais – art. 6.º, n.º 1, alínea f) do RGPD</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">5. Durante quanto tempo conservamos os seus dados?</h2>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Contactos gerais:</strong> até 24 meses após o último contacto, salvo obrigação legal.</li>
                  <li><strong>Propostas não aceites:</strong> até 12 meses.</li>
                  <li><strong>Dados de clientes:</strong> até 5 anos (obrigação fiscal – art. 128.º do Código do IRS).</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">6. Com quem partilhamos os seus dados?</h2>
                <p>
                  Não vendemos nem partilhamos os seus dados com terceiros para fins comerciais. Podemos apenas partilhar com prestadores de serviços essenciais vinculados por contrato de proteção de dados (art. 28 RGPD).
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">7. Quais são os seus direitos?</h2>
                <p>
                  Nos termos do RGPD, tem direito a aceder, retificar, apagar, limitar ou opor-se ao tratamento dos seus dados, bem como solicitar a sua portabilidade. Pode exercer estes direitos contactando-nos por e-mail: <strong>geral@opex-lean.eu</strong>
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">8. Direito de reclamação</h2>
                <p>Se considerar que o tratamento dos seus dados viola o RGPD, pode apresentar reclamação junto da CNPD:</p>
                <p className="mt-2 text-xs text-slate-600">
                  <strong>Comissão Nacional de Proteção de Dados (CNPD)</strong><br />
                  Rua de São Bento, 719, 1300-548 Lisboa | www.cnpd.pt
                </p>
              </div>

              <div>
                <h2 className="font-bold text-opex-dark text-lg mb-2">9. Política de Cookies</h2>
                <p>
                  Este site utiliza exclusivamente armazenamento técnico estritamente necessário ao funcionamento da página e à memorização da sua preferência de idioma (PT/FR), consentimento e progresso local do diagnóstico. Não utilizamos cookies publicitários nem de rastreamento de terceiros.
                </p>
              </div>
            </div>
          </section>

          <section id="mencoes-sec" className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 space-y-8 scroll-mt-20">
            <div className="border-b border-slate-200 pb-6">
              <p className="text-opex-orange font-semibold text-xs uppercase tracking-wider">
                Decreto-Lei n.º 111/2018 e Lei n.º 7/2004
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-1">
                Informação Legal · Menções Legais
              </h2>
              <p className="text-xs text-slate-500 mt-2">Data da última atualização: 28/11/2026</p>
            </div>

            <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">1. Identificação do responsável pelo site</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Nome:</strong> Armandino Seixas — OpEx Lean</li>
                  <li><strong>NIF:</strong> 233429492</li>
                  <li><strong>Endereço:</strong> Rua Dr. Manuel Rodrigues, n.º 3, 2.º Dto., 2760-048 Caxias, Portugal</li>
                  <li><strong>Telefone / WhatsApp:</strong> +351 912 771 681</li>
                  <li><strong>E-mail:</strong> geral@opex-lean.eu</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">2. Atividade profissional</h3>
                <p>
                  Prestação de serviços de consultoria em melhoria da performance operacional, gestão Lean, redução de custos operacionais (OPEX), formação em metodologias de melhoria contínua e acompanhamento à transformação operacional, dirigidos a empresas industriais, logísticas e de serviços nos países de língua portuguesa e francesa (Portugal, França, Bélgica, Marrocos, Tunísia, Brasil, Angola, Moçambique) e internacionalmente sob consulta.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">3. Propriedade intelectual</h3>
                <p>
                  Todo o conteúdo presente neste site (textos, imagens, logótipos, gráficos, metodologias) é propriedade exclusiva de Armandino Seixas ou utilizado com devida autorização. É proibida a reprodução total ou parcial sem autorização prévia por escrito.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">4. Isenção de responsabilidade</h3>
                <p>
                  O conteúdo deste site tem carácter informativo. Armandino Seixas não assume qualquer responsabilidade por eventuais erros, omissões ou decisões tomadas com base nas informações aqui disponibilizadas.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-opex-dark text-lg mb-2">5. Legislação aplicável e foro</h3>
                <p>
                  Estas menções legais regem-se pela legislação portuguesa. Para quaisquer litígios, as partes submetem-se à jurisdição exclusiva dos tribunais portugueses, com foro da Comarca de Lisboa.
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
