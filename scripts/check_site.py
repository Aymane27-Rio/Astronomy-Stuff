from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.references = []
        self.anchors = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id"):
            self.anchors.add(values["id"])
        if tag == "a" and values.get("name"):
            self.anchors.add(values["name"])
        for attribute in ("href", "src"):
            value = values.get(attribute)
            if value:
                self.references.append(value)


pages = {}
errors = []
for page_path in sorted(ROOT.glob("*.html")):
    parser = PageParser()
    parser.feed(page_path.read_text(encoding="utf-8"))
    parser.close()
    pages[page_path.resolve()] = parser

for page_path, parser in pages.items():
    for reference in parser.references:
        parsed = urlsplit(reference)
        if parsed.scheme or parsed.netloc:
            continue

        relative_path = unquote(parsed.path)
        target = (page_path.parent / relative_path).resolve() if relative_path else page_path
        if target.is_dir():
            target = target / "index.html"
        if not target.is_relative_to(ROOT):
            errors.append(f"{page_path.relative_to(ROOT)}: link escapes the site: {reference}")
            continue
        if not target.is_file():
            errors.append(f"{page_path.relative_to(ROOT)}: missing file for {reference}")
            continue

        if parsed.fragment and target.suffix.lower() == ".html":
            target_parser = pages.get(target)
            if target_parser is None:
                target_parser = PageParser()
                target_parser.feed(target.read_text(encoding="utf-8"))
                target_parser.close()
                pages[target] = target_parser
            if unquote(parsed.fragment) not in target_parser.anchors:
                errors.append(f"{page_path.relative_to(ROOT)}: missing anchor in {target.relative_to(ROOT)}: {reference}")

if errors:
    print("Website reference check failed:")
    for error in errors:
        print(f"- {error}")
    raise SystemExit(1)

print(f"Checked {len(pages)} HTML pages; all local files and anchors resolve.")
