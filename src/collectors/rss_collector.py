"""RSS feed collector for AI news and blogs."""

from __future__ import annotations

from datetime import date, datetime

import feedparser

from src.collectors._helpers import clean_feed_title, infer_organization, parse_entry_date
from src.collectors.base import BaseCollector
from src.models import ContentItem, SourceType
from src.evidence import grade
from src.logger import get_logger
from src.utils import (
    ABSTRACT_MAX_CHARS_DEFAULT,
    extract_full_text_from_html,
    fetch_article_text,
    get_http_client,
    load_config,
)

_logger = get_logger("collectors.rss")


class RSSCollector(BaseCollector):
    name = "rss"

    def collect(self, target_date: date | None = None) -> list[ContentItem]:
        config = load_config()
        cfg = config["collectors"]["rss"]
        if not cfg.get("enabled", True):
            return []

        feeds = cfg.get("feeds", [])
        max_chars = config["collectors"].get("abstract_max_chars", ABSTRACT_MAX_CHARS_DEFAULT)
        target_date = target_date or date.today()
        items: list[ContentItem] = []

        client = get_http_client()
        try:
            for feed_cfg in feeds:
                feed_name = feed_cfg["name"]
                feed_url = feed_cfg["url"]
                try:
                    # 走共用 httpx client（有 timeout）抓 bytes 再交給 feedparser。
                    # 直接 feedparser.parse(url) 會用它自帶的 urllib、無 timeout，
                    # 慢／吊死的 feed 會 hang 住整個 run。
                    resp = client.get(feed_url)
                    resp.raise_for_status()
                    parsed = feedparser.parse(resp.content)
                    count = 0
                    for entry in parsed.entries:
                        # 解析發布日期
                        pub_date = parse_entry_date(entry)
                        if pub_date is None:
                            _logger.debug(
                                "Skipping entry: cannot parse date",
                                extra={"feed": feed_name, "title": entry.get("title", "")[:80]},
                            )
                            continue
                        # 只取今天的，但給 1 天的容差
                        if abs((pub_date - target_date).days) > 1:
                            continue

                        # 鏡像 feed 會把日期戳與分類標籤黏進標題，且這些來源多走
                        # pinned 免評分直接生成，污染標題會原樣進生成 prompt。
                        title = clean_feed_title(entry.get("title", ""))
                        if not title:
                            _logger.debug(
                                "Skipping entry: empty title after cleaning",
                                extra={"feed": feed_name, "raw_title": entry.get("title", "")[:80]},
                            )
                            continue

                        article_url = entry.get("link", "")
                        abstract = self._extract_abstract(entry, article_url, client, max_len=max_chars)

                        items.append(
                            ContentItem(
                                source=SourceType.RSS,
                                source_name=feed_name,
                                title=title,
                                url=article_url,
                                authors=[
                                    a.get("name", "") for a in entry.get("authors", [])
                                ]
                                if hasattr(entry, "authors")
                                else [],
                                abstract=abstract,
                                published_date=pub_date,
                                tags=self._extract_tags(entry),
                                organization=infer_organization(feed_name, feed_url),
                                raw_metadata={
                                    "feed_name": feed_name,
                                    "feed_url": feed_url,
                                },
                            )
                        )
                        count += 1

                    _logger.info("RSS feed complete", extra={"feed": feed_name, "count": count})
                except Exception as e:
                    _logger.error("RSS feed error", extra={"feed": feed_name, "error": str(e)})
        finally:
            client.close()

        _logger.info("RSS collection complete", extra={"total_count": len(items)})
        return items

    @staticmethod
    def _extract_abstract(
        entry,
        article_url: str,
        client,
        min_len: int = 1000,
        max_len: int = ABSTRACT_MAX_CHARS_DEFAULT,
    ) -> str:
        """三段 priority 提取 abstract：content:encoded > summary > HTTP fetch。"""
        raw_html = ""
        # Priority 1: content:encoded / Atom content
        if hasattr(entry, "content") and entry.content:
            raw_html = entry.content[0].get("value", "")
        # Priority 2: summary / description
        if not raw_html:
            raw_html = getattr(entry, "summary", "") or getattr(entry, "description", "")

        abstract = extract_full_text_from_html(raw_html, max_len) if raw_html else ""

        # Priority 3: 短摘要補抓
        if (len(abstract) < min_len or grade(abstract) == "D") and article_url:
            fetched = fetch_article_text(article_url, client, max_len)
            if len(fetched) > len(abstract) or (grade(abstract) == "D" and grade(fetched) != "D"):
                abstract = fetched

        return abstract

    @staticmethod
    def _extract_tags(entry) -> list[str]:
        tags = []
        for tag in entry.get("tags", []):
            term = tag.get("term", "")
            if term:
                tags.append(term)
        return tags
