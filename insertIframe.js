__d("insertIframe", ["GlobalCallback", "getBlankIframeSrc", "guid"], function(e, t, n, r, o, a, i) {
    function e(e) {
        var t = e.id != null ? e.id : n("guid")(),
            o = e.name != null ? e.name : n("guid")(),
            a = !1,
            i = !1,
            l = function() {
                a && !i && (i = !0, typeof e.onload == "function" && e.onload(e.root.firstChild))
            },
            s = r("GlobalCallback").create(l);
        if (document.attachEvent) {
            var u = '<iframe id="' + t + '" name="' + o + '"' + (e.title != null ? ' title="' + e.title + '"' : "") + (e.className != null ? ' class="' + e.className + '"' : "") + ' style="border:none;' + (e.width != null ? "width:" + e.width + "px;" : "") + (e.height != null ? "height:" + e.height + "px;" : "") + '" src="' + n("getBlankIframeSrc")() + '" frameborder="0" scrolling="no" allowtransparency="true" onload="' + s + '()"></iframe>';
            e.root.innerHTML = '<iframe src="' + n("getBlankIframeSrc")() + '" frameborder="0" scrolling="no" style="height:1px"></iframe>', a = !0, window.setTimeout(function() {
                e.root.innerHTML = u, e.root.firstChild.src = e.url, typeof e.onInsert == "function" && e.onInsert(e.root.firstChild)
            }, 0)
        } else s = document.createElement("iframe"), s.id = t, s.name = o, s.onload = l, s.scrolling = "no", s.style.border = "none", s.style.overflow = "hidden", e.title != null && (s.title = e.title), e.className != null && (s.className = e.className), e.height !== void 0 && (s.style.height = e.height + "px"), e.width !== void 0 && (e.width === "100%" ? s.style.width = e.width : s.style.width = e.width + "px"), e.root.appendChild(s), a = !0, s.src = e.url, e.onInsert && e.onInsert(s)
    }
    i.default = e
}, 98)