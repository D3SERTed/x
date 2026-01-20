__d("sdk.Canvas.IframeHandling", ["DOMWrapper", "sdk.RPC"], function(c, t, n, r, o, a, i) {
    var e = null,
        l;

    function s() {
        var e = r("DOMWrapper").getWindow().document,
            t = e.body;
        e = e.documentElement;
        var n = Math.max(t.offsetTop, 0),
            o = Math.max(e.offsetTop, 0),
            a = t.scrollHeight + n;
        return t = t.offsetHeight + n, n = e.scrollHeight + o, e = e.offsetHeight + o, Math.max(a, t, n, e)
    }

    function u(e) {
        typeof e != "object" && (e = {});
        var t = 0,
            r = 0;
        if (e.height || (e.height = s(), t = 16, r = 4), e.frame || (e.frame = window.name || "iframe_canvas"), l) {
            var o = l.height;
            if (o = e.height - o, o <= r && o >= -t) return !1
        }
        return l = e, n("sdk.RPC").remote.setSize(e), !0
    }

    function c(t, n) {
        n === void 0 && typeof t == "number" && (n = t, t = !0), t || t === void 0 ? (e === null && (e = window.setInterval(function() {
            u()
        }, n || 100)), u()) : e !== null && (window.clearInterval(e), e = null)
    }
    n("sdk.RPC").stub("setSize"), t = {
        setSize: u,
        setAutoGrow: c
    }, o = t, i.default = o
}, 98)