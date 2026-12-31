from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit


ORIGIN = "https://impactraafrica.com.ng"

MODIFIER_SCRIPT = r"""<script>
(function () {
  function modifyHomepage() {
    if (!document.body || location.pathname !== "/") return;

    const hero = document.querySelector(".hero");
    if (!hero) return;

    const actions = hero.querySelector(".actions");
    if (!actions) return;

    let explore;
    actions.querySelectorAll("a, button").forEach((node) => {
      if (/^Explore programmes\b/i.test((node.textContent || "").trim())) explore = node;
    });

    if (explore) {
      explore.text = "Get started";
      explore.textContent = "Get started";
      explore.setAttribute("href", "/plans");
      explore.className = "btn gold";
    } else {
      const getStarted = document.createElement("a");
      getStarted.textContent = "Get started";
      getStarted.setAttribute("href", "/plans");
      getStarted.className = "btn gold";
      actions.insertBefore(getStarted, actions.firstChild);
    }

    if (!document.querySelector("#replicatedExploreLink")) {
      const insertAfter = document.querySelector(".quick");
      if (insertAfter) {
        const moved = document.createElement("a");
        moved.id = "replicatedExploreLink";
        moved.href = "/programmes";
        moved.className = "btn light";
        moved.textContent = "Explore programmes";
        insertAfter.insertAdjacentElement("afterend", moved);
        moved.style.margin = "18px 0";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", modifyHomepage);
  setTimeout(modifyHomepage, 100);
  setTimeout(modifyHomepage, 500);
  setInterval(modifyHomepage, 1000);
})();
</script>"""

MODIFIER_JS = r"""
(function () {
  function modifyHomepage() {
    if (!document.body) return;

    const replacements = [
      [/Blessing Israel Okon/gi, "Blessing Israel Okon"],
      [/Israel Okon Blessing/gi, "Blessing Israel Okon"],
      [/9021814773/g, "9021814773"]
    ];

    replacements.forEach(([pattern, replacement]) => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        if (pattern.test(node.nodeValue)) node.nodeValue = node.nodeValue.replace(pattern, replacement);
      });
    });

    document.querySelectorAll('a[href*="t.me"]').forEach((link) => {
      link.setAttribute("href", "https://t.me/BigTee004");
    });

    if (location.pathname !== "/" && location.hash !== "" && location.hash !== "#home") return;

    const links = Array.from(document.querySelectorAll("a, button"));
    links.forEach((node) => {
      const text = (node.textContent || "").trim();
      if (/^Explore programmes\b/i.test(text) && node.closest(".hero")) {
        node.textContent = "Get started";
        node.setAttribute("href", "/plans");
        node.className = "btn gold";
      }
    });

    const hero = document.querySelector(".hero");
    if (hero) {
      const actions = hero.querySelector(".actions");
      if (actions) {
        actions.querySelectorAll("a, button").forEach((node) => {
          const text = (node.textContent || "").trim();
          if (/^Explore programmes\b/i.test(text)) {
            node.textContent = "Get started";
            node.setAttribute("href", "/plans");
            node.className = "btn gold";
          }
        });
      }
    }

    if (!document.querySelector("#replicatedExploreLink")) {
      const nextSection = document.querySelector(".quick, .perkBlock, #app section");
      if (nextSection) {
        const explore = document.createElement("a");
        explore.id = "replicatedExploreLink";
        explore.href = "/programmes";
        explore.className = "btn light";
        explore.textContent = "Explore programmes";
        nextSection.insertAdjacentElement("afterbegin", explore);
      }
    }

    if (location.pathname === "/") {
      document.querySelectorAll("#app article, #app section, #app div").forEach((node) => {
        const text = (node.textContent || "");
        if (
          node.children.length > 0 &&
          (
            (/Choose a package/i.test(text) || /Membership plans/i.test(text) ||
             /Compare Magnate and Tycoon/i.test(text) ||
             /Choose a membership plan/i.test(text)) &&
            /Magnate|Tycoon/i.test(text)
          )
        ) {
          node.style.display = "none";
        }
      });
    }
  }

  const observer = new MutationObserver(modifyHomepage);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", modifyHomepage);
  setTimeout(modifyHomepage, 100);
  setInterval(modifyHomepage, 500);
  modifyHomepage();
})();
"""

PAYMENT_STYLE = r"""
<style>
#replicatedExploreLink{margin-left:4px}
@media(max-width:620px){#replicatedExploreLink{display:inline-flex}}
</style>
"""


class ProxyHandler(BaseHTTPRequestHandler):
    server_version = "ImpactraLocalProxy/1.0"

    def send_body(self, status, body, content_type):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def proxy(self):
        if urlsplit(self.path).path == "/__local-mods.js":
            body = MODIFIER_JS.encode("utf-8")
            self.send_body(200, body, "application/javascript")
            return
        target = ORIGIN + self.path
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length) if length else None
        method = "POST" if body is not None else "GET"

        headers = {
            "User-Agent": self.headers.get("User-Agent", "Mozilla/5.0"),
            "Accept": self.headers.get("Accept", "*/*"),
        }
        if self.headers.get("Content-Type"):
            headers["Content-Type"] = self.headers["Content-Type"]
        if self.headers.get("Cookie"):
            headers["Cookie"] = self.headers["Cookie"]

        request = Request(target, data=body, headers=headers, method=method)
        try:
            with urlopen(request, timeout=30) as response:
                response_body = response.read()
                content_type = response.headers.get_content_type()
                if content_type == "text/html":
                    text = response_body.decode("utf-8", errors="replace")
                    injection = PAYMENT_STYLE + MODIFIER_SCRIPT
                    if "</head>" in text:
                        text = text.replace("</head>", injection + "</head>")
                    elif "<body>" in text:
                        text = text.replace("<body>", "<body>" + injection)
                    elif "<body" in text:
                        text = text.replace("<body", injection + "<body", 1)
                    response_body = text.encode("utf-8")
                self.send_response(response.status)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Length", str(len(response_body)))
                self.end_headers()
                self.wfile.write(response_body)
        except HTTPError as error:
            self.send_body(error.code, error.read(), "text/plain")
        except URLError as error:
            self.send_body(502, str(error).encode("utf-8"), "text/plain")

    do_GET = proxy
    do_POST = proxy

    def log_message(self, format, *args):
        print("%s - %s" % (self.address_string(), format % args))


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 5500), ProxyHandler).serve_forever()
