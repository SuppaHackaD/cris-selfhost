#!/usr/bin/env python3
"""Gera o ícone do C.R.I.S. a partir de uma imagem-fonte.

Uso (de qualquer pasta):
    python inno/gerar_icone.py [caminho/da/imagem.png]

Sem argumento, usa inno/icon-fonte.png (ao lado deste script).
A imagem deve ser quadrada (ou é centralizada em um quadrado).

Gera:
    inno/cris.ico           — 16..256 px, para o instalador e os atalhos
    src/winres/icon*.png    — para embutir nos .exe (via go-winres)

Fluxo completo para trocar o ícone dos .exe:
    1. python inno/gerar_icone.py minha-imagem.png
    2. cd src && go-winres make --arch amd64 --out rsrc
       (go-winres: go install github.com/tc-hib/go-winres@latest)
    3. compilar.bat
    4. empacotar.bat
"""
import io
import os
import struct
import sys

from PIL import Image

SIZES_ICO = [16, 24, 32, 48, 64, 128, 256]
SIZES_WINRES = [16, 24, 32, 48, 64, 256]

HERE = os.path.dirname(os.path.abspath(__file__))


def load_source(arg_path: str | None) -> Image.Image:
    path = arg_path or os.path.join(HERE, "icon-fonte.png")
    if not os.path.exists(path):
        sys.exit(
            "Imagem-fonte nao encontrada: %s\n"
            "Passe o caminho: python inno/gerar_icone.py minha-imagem.png" % path
        )
    im = Image.open(path).convert("RGBA")
    # centraliza em um quadrado com fundo transparente, se nao for quadrada
    if im.width != im.height:
        side = max(im.width, im.height)
        canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
        im = canvas
    return im


def downscale(im: Image.Image, size: int) -> Image.Image:
    """Reduz com passos sucessivos (metade a metade) para evitar aliasing."""
    while im.width > size * 2:
        im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
    return im.resize((size, size), Image.LANCZOS)


def save_ico(src: Image.Image, path: str, sizes) -> None:
    frames = []
    for sz in sizes:
        buf = io.BytesIO()
        downscale(src, sz).save(buf, format="PNG")
        frames.append((sz, buf.getvalue()))

    header = struct.pack("<HHH", 0, 1, len(frames))
    offset = 6 + 16 * len(frames)
    directory = b""
    for sz, data in frames:
        dim = sz if sz < 256 else 0
        directory += struct.pack("<BBBBHHII", dim, dim, 0, 0, 1, 32, len(data), offset)
        offset += len(data)

    with open(path, "wb") as f:
        f.write(header + directory + b"".join(d for _, d in frames))


def main() -> None:
    arg = sys.argv[1] if len(sys.argv) > 1 else None
    src = load_source(arg)

    ico_path = os.path.join(HERE, "cris.ico")
    save_ico(src, ico_path, SIZES_ICO)
    print("ico  :", ico_path)

    winres_dir = os.path.join(HERE, "..", "src", "winres")
    os.makedirs(winres_dir, exist_ok=True)
    for sz in SIZES_WINRES:
        out = os.path.join(winres_dir, f"icon{sz}.png")
        downscale(src, sz).save(out, format="PNG")
        print("png  :", os.path.normpath(out))

    print(
        "\nProximos passos:\n"
        "  cd src && go-winres make --arch amd64 --out rsrc\n"
        "  depois: compilar.bat e empacotar.bat"
    )


if __name__ == "__main__":
    main()
