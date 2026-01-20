__d("sdk.PluginUtils", ["resolveURI", "sdk.Event"], function(o, l, n, r, s, u, i) {
    var e = {
        string: function(t) {
            return t
        },
        bool: function(t) {
            return t != null ? /^(?:true|1|yes|on)$/i.test(t) : void 0
        },
        url: function(t) {
            return n("resolveURI")(t)
        },
        url_maybe: function(t) {
            return t != null && t !== "" ? n("resolveURI")(t) : void 0
        },
        hostname: function(t) {
            return t != null && t !== "" ? t : "window.location.hostname"
        },
        px: function(t) {
            if (typeof t == "string") {
                var e = t.match(/^(\d+)(?:px)?$/);
                return e != null ? parseInt(e[0], 10) : void 0
            } else return typeof t == "number" ? t : void 0
        },
        text: function(t) {
            return t
        }
    };

    function t(e, t) {
        var n;
        return (n = (n = (n = (n = (n = (n = e[t]) != null ? n : e[t.replace(/_/g, "-")]) != null ? n : e[t.replace(/_/g, "")]) != null ? n : e["data-" + t]) != null ? n : e["data-" + t.replace(/_/g, "-")]) != null ? n : e["data-" + t.replace(/_/g, "")]) != null ? n : void 0
    }

    function o(n, r, o, a) {
        Object.keys(n).forEach(function(i) {
            if (n[i] === "text" && !o[i]) {
                var l;
                o[i] = (l = (l = r.textContent) != null ? l : r.innerText) != null ? l : void 0, r.setAttribute(i, o[i])
            }
            a[i] = e[n[i]](t(o, i))
        })
    }

    function a(e, t, n) {
        t === "100%" ? e.style.width = "100%" : t != null && t !== "" && (e.style.width = t + "px"), (n != null && n !== "" || n === 0) && (e.style.height = n + "px")
    }

    function l(e) {
        return function(t) {
            t = {
                width: t.width,
                height: t.height,
                pluginID: e
            }, r("sdk.Event").fire("xfbml.resize", t)
        }
    }

    function s(e) {
        return e === "100%" ? "100%" : e != null ? parseInt(e, 10) : void 0
    }

    function u(e) {
        e != null && a(e, 0, 0)
    }
    var c = {
        skin: "string",
        font: "string",
        width: "string",
        height: "px",
        ref: "string",
        lazy: "bool",
        color_scheme: "string"
    };
    i.getVal = t, i.validate = o, i.resize = a, i.resizeBubbler = l, i.parse = s, i.collapseIframe = u, i.baseParams = c
}, 98)