import json
import os
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).resolve().parent
TEMP_DIR = ROOT / "temp"
MANIFEST = ROOT / "temp-files.json"


def main() -> int:
    if not TEMP_DIR.is_dir():
        print(f"找不到目录: {TEMP_DIR}")
        return 1

    files = []
    for path in sorted(TEMP_DIR.iterdir(), key=lambda item: (item.name.casefold(), item.name)):
        if (
            path.name.startswith(".")
            or path.name.startswith("~$")
            or path.is_symlink()
            or not path.is_file()
        ):
            continue

        try:
            metadata = path.stat()
        except OSError as error:
            print(f"无法读取文件信息: {path.name} ({error})")
            return 1

        files.append(
            {
                "name": path.name,
                "size": metadata.st_size,
                "modified": int(metadata.st_mtime),
                "url": f"/temp/{quote(path.name, safe='')}",
            }
        )

    content = json.dumps({"files": files}, ensure_ascii=False, indent=2) + "\n"
    temporary_manifest = MANIFEST.with_name(MANIFEST.name + ".tmp")
    try:
        temporary_manifest.write_text(content, encoding="utf-8")
        os.replace(temporary_manifest, MANIFEST)
    except OSError as error:
        print(f"无法写入清单: {error}")
        return 1

    print(f"已更新 {MANIFEST.name}: {len(files)} 个文件")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())