"""Download the pinned CC0 source assets for the Bobo environment."""
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
from pathlib import Path
import subprocess
import sys

from PIL import Image

SOURCE = Path(sys.argv[1])
PUBLIC = Path(sys.argv[2])
SOURCE.mkdir(parents=True, exist_ok=True)
PUBLIC.mkdir(parents=True, exist_ok=True)

def fetch(url):
    return subprocess.check_output(["curl", "-fsSL", "--retry", "2", "--max-time", "50", url])

def catalog(asset):
    return json.loads(fetch(f"https://api.polyhaven.com/files/{asset}"))

def textures(label, asset):
    files = catalog(asset)
    for name, key in {"color": "Diffuse", "normal": "nor_gl", "arm": "arm"}.items():
        source = files[key]["1k"]["jpg"]["url"]
        raw = fetch(source)
        (SOURCE / f"{label}-{name}.jpg").write_bytes(raw)
        image = Image.open(BytesIO(raw)).convert("RGB")
        image.thumbnail((1024, 1024) if label=="clay" else (768, 768))
        image.save(PUBLIC / f"{label}-{name}.webp", quality=87 if name=="normal" else 85, method=5)

def environment():
    files = catalog("safari_sunset")
    (PUBLIC/"safari-sunset.hdr").write_bytes(fetch(files["hdri"]["1k"]["hdr"]["url"]))

def bush():
    original = catalog("searsia_lucida")["gltf"]["1k"]["gltf"]
    base = SOURCE / "searsia_lucida"
    base.mkdir(exist_ok=True)
    (base / "searsia_lucida.gltf").write_bytes(fetch(original["url"]))
    for path, spec in original["include"].items():
        target = base / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(fetch(spec["url"]))

def acacia():
    source = "https://cdn.mint.gg/owned-artifacts/f9b082a572ffa7d55c2d518368399ddf94b98333af10cb5d70a3b615470254a5"
    m = fetch(source)
    if m[:4] != b"glTF":
        raise RuntimeError("The acquired acacia is not a GLB.")
    (SOURCE/"acacia.glb").write_bytes(m)

with ThreadPoolExecutor(max_workers=5) as executor:
    work = [executor.submit(textures, key, asset) for key, asset in {
        "clay": "patterned_clay_plaster",
        "rock": "rock_face_03",
        "sand": "brown_mud_02",
        "wood": "wood_planks_dirt",
    }.items()]
    work.extend([executor.submit(environment), executor.submit(bush), executor.submit(acacia)])
    for job in work:
        job.result()
