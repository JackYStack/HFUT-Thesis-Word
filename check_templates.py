"""Check the four published DOCX packages using only the Python standard library."""
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def check(path):
    ug = path.stem == "bachelor"
    with ZipFile(path) as file:
        assert file.testzip() is None
        assert not any("vbaProject" in n or "embeddings/" in n for n in file.namelist())
        for name in file.namelist():
            if name.endswith(".rels"):
                assert all(r.get("TargetMode") != "External" for r in ET.fromstring(file.read(name)))
        read = lambda name: ET.fromstring(file.read("word/" + name + ".xml"))
        doc, styles = read("document"), read("styles")
        sections = list(doc.iter(W + "sectPr"))
        assert len(sections) == 4
        primary = sections[2]
        margin = primary.find(W + "pgMar")
        for side, mm in zip(("top", "bottom", "left", "right"),
                            (30, 30, 28, 28) if ug else (25.4, 25.4, 30, 30)):
            assert abs(int(margin.get(W + side)) - mm * 1440 / 25.4) < 1.1
        for section, kind in zip(sections[1:], ("upperRoman", "decimal", "decimal")):
            numbering = section.find(W + "pgNumType")
            assert numbering.get(W + "fmt") == kind
            assert numbering.get(W + "start") == (None if section is sections[3] else "1")
        body = next(s for s in styles.iter(W + "style") if s.get(W + "styleId") == "ThesisBody")
        spacing = next(body.iter(W + "spacing"))
        assert spacing.get(W + "lineRule") == "exact"
        assert spacing.get(W + "line") == ("440" if ug else "400")
        assert next(body.iter(W + "sz")).get(W + "val") == "24"
        assert next(body.iter(W + "ind")).get(W + "firstLine") == "480"
        assert any("TOC " in (x.text or "") for x in doc.iter(W + "instrText"))
        text = "".join("".join(doc.itertext()).split())
        assert (text.index("致谢") > text.index("参考文献")) == ug
        assert ("校外导师" in text) == (path.stem == "professional")
        assert ("评阅与答辩委员会名单" in text) == (path.stem == "doctor")
        for rel in primary.findall(W + "headerReference"):
            if rel.get(W + "type") == "even":
                rid = rel.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id")
                target = next(r.get("Target") for r in ET.fromstring(file.read("word/_rels/document.xml.rels"))
                              if r.get("Id") == rid)
                header = "".join(ET.fromstring(file.read("word/" + target)).itertext())
                assert ("专业硕士" in header) == (path.stem == "professional")
                assert "合肥工业大学" in header
                break
        else:
            raise AssertionError("Missing even-page header")
    print("OK", path.name)


if __name__ == "__main__":
    for degree in ("bachelor", "academic", "professional", "doctor"):
        check(ROOT / "templates" / (degree + ".docx"))
