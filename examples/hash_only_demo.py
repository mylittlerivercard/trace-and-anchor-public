"""
Hash-only demo: compute a SHA-256 digest locally and prepare the payload
you would send to /api/artworks/anchor-hash/.
"""
import hashlib
import json
from pathlib import Path

FILE_PATH = Path("./sample.bin")

def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main() -> None:
    digest = sha256_file(FILE_PATH)
    payload = {
        "hash": digest,
        "filename": FILE_PATH.name,
        "metadata": {"notes": "hash-only demo; no file uploaded"}
    }
    print("SHA-256:", digest)
    print("Request body:")
    print(json.dumps(payload, indent=2))

if __name__ == "__main__":
    main()
