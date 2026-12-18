"""按 sources.json 从原发布方下载参考资料，校验 SHA-256。仅依赖 Python 标准库。"""
import argparse
import hashlib
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent


def retrieve(item, folder):
    name = item["file"]
    if Path(name).name != name or not item["url"].startswith("https://"):
        raise ValueError("清单中的路径或协议无效")
    path = folder / name
    present = path.exists()
    if present:
        data = path.read_bytes()
    else:
        request = Request(item["url"], headers={"User-Agent": "HFUT-Thesis-Word/1.0"})
        with urlopen(request, timeout=35) as response:
            data = response.read()
    if hashlib.sha256(data).hexdigest() != item["sha256"]:
        raise ValueError("内容与存档校验值不同。请检查原发布页是否更新或要求验证")
    if not present:
        with path.open("xb") as file:
            file.write(data)
    return "已核对" if present else "已下载并核对"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "originals")
    folder = parser.parse_args().output
    folder.mkdir(parents=True, exist_ok=True)
    items = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
    failed = False
    with ThreadPoolExecutor(max_workers=3) as pool:
        tasks = [(i, pool.submit(retrieve, i, folder)) for i in items]
        for item, task in tasks:
            try:
                print(task.result(), item["file"])
            except (OSError, ValueError) as error:
                failed = True
                print("未确认", item["file"], error, item["source"])
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
