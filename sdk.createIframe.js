__d("sdk.createIframe", ["DOMEventListener", "getBlankIframeSrc", "guid", "isNumberLike"], function(e, t, n, r, o, a, i) {
    function e(e) {
        var t = c("Object", "assign", !1, {}, e),
            o, a = t.name || n("guid")(),
            i = t.root,
            l = t.style || {
                border: "none"
            },
            s = t.url,
            u = t.onload,
            d = t.onerror;
        o = document.createElement("iframe"), o.name = a, delete t.style, delete t.name, delete t.url, delete t.root, delete t.onload, delete t.onerror, delete t.height, delete t.width, t.frameBorder === void 0 && (t.frameBorder = 0), t.allowTransparency === void 0 && (t.allowTransparency = !0), t.allowFullscreen === void 0 && (t.allowFullscreen = !0), t.scrolling === void 0 && (t.scrolling = "no"), t.allow === void 0 && (t.allow = "encrypted-media"), t.lazy && (t.loading = "lazy", l.visibility && delete l.visibility), delete t.lazy, e.width != null && n("isNumberLike")(e.width) && (o.width = e.width + "px"), e.height != null && n("isNumberLike")(e.height) && (o.height = e.height + "px"), t.testid && o.dataset != null && (o.dataset.testid = t.testid, delete t.testid);
        for (a in t) Object.prototype.hasOwnProperty.call(t, a) && o.setAttribute(a, t[a]);
        if (c("Object", "assign", !1, o.style, l), o.src = n("getBlankIframeSrc")(), i != null && i.appendChild(o), u) var m = r("DOMEventListener").add(o, "load", function() {
            m.remove(), u()
        });
        if (d) var p = r("DOMEventListener").add(o, "error", function() {
            p.remove(), d()
        });
        return o.src = s, o
    }
    i.default = e
}, 98)