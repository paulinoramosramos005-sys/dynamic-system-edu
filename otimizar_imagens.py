import os
from PIL import Image, ImageOps

PASTA_SAIDA = "assets/img"
os.makedirs(PASTA_SAIDA, exist_ok=True)

def gerar_favicon(caminho_origem):
    img = Image.open(caminho_origem).convert("RGBA")
    favicon = ImageOps.fit(img, (512, 512), Image.Resampling.LANCZOS)
    destino = os.path.join(PASTA_SAIDA, "favicon.png")
    favicon.save(destino, "PNG", optimize=True)
    print(f"[OK] Favicon guardado em: {destino}")

def gerar_banner_whatsapp(caminho_origem):
    img = Image.open(caminho_origem).convert("RGB")
    banner = ImageOps.fit(img, (1200, 630), Image.Resampling.LANCZOS)
    destino = os.path.join(PASTA_SAIDA, "banner-whatsapp.jpg")
    
    qualidade = 85
    banner.save(destino, "JPEG", quality=qualidade, optimize=True)
    while os.path.getsize(destino) > 290 * 1024 and qualidade > 30:
        qualidade -= 10
        banner.save(destino, "JPEG", quality=qualidade, optimize=True)
        
    tamanho_kb = os.path.getsize(destino) / 1024
    print(f"[OK] Banner WhatsApp guardado em: {destino} ({tamanho_kb:.1f} KB)")

if __name__ == "__main__":
    print("=== Otimizador de Imagens Dynamic System 1.7 ===")
    arq_logo = input("Caminho da foto do logótipo (ex: /sdcard/Download/logo.png): ").strip()
    arq_banner = input("Caminho da foto para o banner (deixe vazio para usar o mesmo logo): ").strip()
    
    if not arq_banner:
        arq_banner = arq_logo
        
    if os.path.exists(arq_logo):
        gerar_favicon(arq_logo)
    else:
        print(f"[ERRO] Ficheiro não encontrado: {arq_logo}")
        
    if os.path.exists(arq_banner):
        gerar_banner_whatsapp(arq_banner)
    else:
        print(f"[ERRO] Ficheiro não encontrado: {arq_banner}")
