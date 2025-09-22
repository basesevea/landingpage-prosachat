# Script PowerShell para criar imagens SVG da landing page ProsaChat

$images = @(
    @{name="prosachat-master-03.svg"; title="ProsaChat Master"; desc="Ícone principal"},
    @{name="prosachat-master-04.svg"; title="ProsaChat Features"; desc="Recursos principais"},
    @{name="icon-prosachat-call.svg"; title="ProsaChat Call"; desc="Ícone de contato"},
    @{name="icon-dashboard.svg"; title="Dashboard"; desc="Painel de controle"},
    @{name="icon-multi-atendente.svg"; title="Multi Atendente"; desc="Múltiplos atendentes"},
    @{name="icon-mensagens-automaticas.svg"; title="Mensagens Automáticas"; desc="Automação"},
    @{name="icon-etiquetas.svg"; title="Etiquetas"; desc="Tags e categorias"},
    @{name="icon-filas-atendimento.svg"; title="Filas"; desc="Filas de atendimento"},
    @{name="icon-visualizacao-atendimento.svg"; title="Visualização"; desc="Monitoramento"},
    @{name="icon-transferencia-conversas.svg"; title="Transferência"; desc="Encaminhamento"},
    @{name="icon-campanhas-automacao.svg"; title="Campanhas"; desc="Marketing"},
    @{name="icon-agendamentos.svg"; title="Agendamentos"; desc="Agenda"},
    @{name="icon-chat-interno.svg"; title="Chat Interno"; desc="Comunicação interna"},
    @{name="icon-inteligencia-artificial.svg"; title="IA"; desc="Inteligência Artificial"},
    @{name="icon-kanban.svg"; title="Kanban"; desc="Gestão visual"},
    @{name="icon-maturacao-chip.svg"; title="Maturação"; desc="Preparação de chip"},
    @{name="icon-integracoes.svg"; title="Integrações"; desc="Conectividade"},
    @{name="icon-automatize.svg"; title="Automatize"; desc="Automação"},
    @{name="icon-campanhas.svg"; title="Campanhas"; desc="Marketing"},
    @{name="icon-encaminhe.svg"; title="Encaminhe"; desc="Transferência"},
    @{name="icon-acelera.svg"; title="Acelera"; desc="Aceleração"},
    @{name="icon-plano-start.svg"; title="Plano Start"; desc="Plano inicial"},
    @{name="icon-plano-flow.svg"; title="Plano Flow"; desc="Plano intermediário"},
    @{name="icon-plano-core.svg"; title="Plano Core"; desc="Plano avançado"},
    @{name="icon-plano-pulse.svg"; title="Plano Pulse"; desc="Plano premium"}
)

foreach ($img in $images) {
    $svgContent = @"
<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="10" fill="#f8fffe"/>
  <rect x="20" y="20" width="60" height="60" rx="8" fill="#e8f5f3"/>
  <circle cx="50" cy="45" r="12" fill="#247d64"/>
  <path d="M42 50L46 54L58 42" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="50" y="80" text-anchor="middle" fill="#666" font-family="Arial, sans-serif" font-size="8">$($img.title)</text>
</svg>
"@
    
    $svgContent | Out-File -FilePath "assets/images/$($img.name)" -Encoding UTF8
    Write-Host "✅ Criado: $($img.name)"
}

# Criar logo da sévea digital em preto
$logoBlackSvg = @"
<svg width="200" height="60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="60" rx="8" fill="#212121"/>
  <text x="100" y="35" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">sévea®digital</text>
</svg>
"@

$logoBlackSvg | Out-File -FilePath "assets/images/logo-sevea-digital-black.svg" -Encoding UTF8
Write-Host "✅ Criado: logo-sevea-digital-black.svg"

Write-Host "🎉 Todas as imagens SVG foram criadas com sucesso!"


