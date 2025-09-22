#!/usr/bin/env python3
"""
Script para baixar imagens essenciais da landing page ProsaChat
"""

import requests
import os
from urllib.parse import urlparse

# URLs das imagens importantes
images_to_download = {
    'logo-sevea-digital.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/logo-sevea-digital-oficial-black.svg',
    'logo-prosachat.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/logo-prosachat-01.svg',
    'prosachat-master-03.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-maste-03.svg',
    'prosachat-master-04.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-maste-04.svg',
    'icon-prosachat-call.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-call-01.svg',
    'icon-dashboard.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-dashboard.svg',
    'icon-multi-atendente.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-multi-atendente.svg',
    'icon-mensagens-automaticas.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-mensagens-automaticas.svg',
    'icon-etiquetas.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-etiquetas.svg',
    'icon-filas-atendimento.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-filas-atendimento-01.svg',
    'icon-visualizacao-atendimento.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-visualizacao-de-atendimento.svg',
    'icon-transferencia-conversas.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-transferencia-de-conversas-01.svg',
    'icon-campanhas-automacao.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-campanhas-automacao.svg',
    'icon-agendamentos.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-agendamentos-01.svg',
    'icon-chat-interno.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-chat-interno-01.svg',
    'icon-inteligencia-artificial.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-inteligencia-artificial.svg',
    'icon-kanban.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-kanban.svg',
    'icon-maturacao-chip.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-maturacao-de-chip-01.svg',
    'icon-integracoes.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-outras-integracoes-01.svg',
    'icon-automatize.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-automatize.svg',
    'icon-campanhas.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-campanhas.svg',
    'icon-encaminhe.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-encaminhe.svg',
    'icon-acelera.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-acelera.svg',
    'icon-plano-start.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-plano-start.svg',
    'icon-plano-flow.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-plano-flow.svg',
    'icon-plano-core.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-plano-core.svg',
    'icon-plano-pulse.svg': 'https://seveadigital.com/wp-content/uploads/2025/05/icon-prosachat-plano-pulse.svg'
}

def download_image(url, filename):
    """Baixa uma imagem da URL fornecida"""
    try:
        print(f"Baixando: {filename}")
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        
        with open(f"assets/images/{filename}", 'wb') as f:
            f.write(response.content)
        
        print(f"✅ {filename} baixado com sucesso")
        return True
        
    except requests.exceptions.RequestException as e:
        print(f"❌ Erro ao baixar {filename}: {e}")
        return False
    except Exception as e:
        print(f"❌ Erro inesperado ao baixar {filename}: {e}")
        return False

def main():
    """Função principal"""
    print("🚀 Iniciando download das imagens do ProsaChat...")
    print("=" * 50)
    
    # Criar diretório se não existir
    os.makedirs("assets/images", exist_ok=True)
    
    success_count = 0
    total_count = len(images_to_download)
    
    for filename, url in images_to_download.items():
        if download_image(url, filename):
            success_count += 1
    
    print("=" * 50)
    print(f"📊 Download concluído: {success_count}/{total_count} imagens baixadas")
    
    if success_count == total_count:
        print("🎉 Todas as imagens foram baixadas com sucesso!")
    else:
        print("⚠️  Algumas imagens não puderam ser baixadas. Usando placeholders...")
        # Criar placeholders para imagens não baixadas
        create_placeholders()

def create_placeholders():
    """Cria placeholders para imagens não baixadas"""
    placeholder_svg = '''<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="5" fill="#f8fffe"/>
  <rect x="25" y="25" width="50" height="50" rx="3" fill="#e8f5f3"/>
  <circle cx="50" cy="42" r="8" fill="#247d64"/>
  <path d="M42 50L46 54L58 42" stroke="#247d64" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>'''
    
    for filename in images_to_download.keys():
        if not os.path.exists(f"assets/images/{filename}"):
            with open(f"assets/images/{filename}", 'w') as f:
                f.write(placeholder_svg)
            print(f"📝 Placeholder criado para: {filename}")

if __name__ == "__main__":
    main()


