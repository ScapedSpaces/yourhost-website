#!/usr/bin/env python3
"""Fetch each property's Airbnb iCal export and write busy-date ranges to
data/availability/<slug>.json, which the static site reads when there is no
live /api/availability server (e.g. GitHub Pages).

Calendar URLs contain private tokens, so they come from the ICAL_URLS_JSON
environment variable (a GitHub Actions secret) or ical-urls.local.json.
"""
import json
import os
import re
import ssl
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data", "availability")

try:
    import certifi
    CTX = ssl.create_default_context(cafile=certifi.where())
except ImportError:
    CTX = ssl.create_default_context()


def load_urls():
    if os.environ.get("ICAL_URLS_JSON"):
        return json.loads(os.environ["ICAL_URLS_JSON"])
    with open(os.path.join(ROOT, "ical-urls.local.json"), encoding="utf-8") as f:
        return json.load(f)


def parse(text):
    starts = re.findall(r"DTSTART;VALUE=DATE:(\d{8})", text)
    ends = re.findall(r"DTEND;VALUE=DATE:(\d{8})", text)
    fmt = lambda d: f"{d[0:4]}-{d[4:6]}-{d[6:8]}"
    return [{"start": fmt(s), "end": fmt(e)} for s, e in zip(starts, ends)]


def main():
    os.makedirs(OUT, exist_ok=True)
    failed = 0
    changed = False
    for slug, url in load_urls().items():
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=20, context=CTX) as resp:
                text = resp.read().decode("utf-8", errors="replace")
            ranges = parse(text)
            if "BEGIN:VCALENDAR" not in text:
                raise ValueError("response was not an iCal feed")
            path = os.path.join(OUT, f"{slug}.json")
            # fetchedAt is refreshed every run so the site can say how current it is;
            # "changed" tells the workflow whether there is anything worth committing.
            old = None
            try:
                with open(path, encoding="utf-8") as f:
                    old = json.load(f).get("ranges")
            except (OSError, ValueError):
                pass
            with open(path, "w", encoding="utf-8") as f:
                json.dump({"slug": slug, "ranges": ranges, "fetchedAt": time.time()}, f, indent=1)
            if old != ranges:
                changed = True
                print(f"{slug}: updated ({len(ranges)} bookings)")
            else:
                print(f"{slug}: unchanged")
        except Exception as e:  # keep the last good file; flag failure at the end
            failed += 1
            print(f"{slug}: FAILED — {e}", file=sys.stderr)
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            f.write(f"changed={'true' if changed else 'false'}\n")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
