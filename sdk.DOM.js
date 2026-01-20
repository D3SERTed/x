__d("sdk.DOM", ["guid", "sdk.domReady"], function(o, a, n, s, u, d, i) {
    var e = {},
        t = {};

    function r(e, t) {
        return e = e.getAttribute(t) || e.getAttribute(t.replace(/_/g, "-")) || e.getAttribute(t.replace(/-/g, "_")) || e.getAttribute(t.replace(/-/g, "")) || e.getAttribute(t.replace(/_/g, "")) || e.getAttribute("data-" + t) || e.getAttribute("data-" + t.replace(/_/g, "-")) || e.getAttribute("data-" + t.replace(/-/g, "_")) || e.getAttribute("data-" + t.replace(/-/g, "")) || e.getAttribute("data-" + t.replace(/_/g, "")), e != null ? String(e) : null
    }

    function o(e, t) {
        return e = r(e, t), e != null ? /^(true|1|yes|on)$/.test(e) : null
    }

    function a(e, t) {
        try {
            e.innerHTML = t
        } catch (e) {
            throw new Error("Could not set innerHTML : " + e.message)
        }
    }

    function l(e, t) {
        return e = " " + e.className + " ", e.indexOf(" " + t + " ") >= 0
    }

    function s(e, t) {
        e != null && (l(e, t) || (e.className = e.className + " " + t))
    }

    function u(e, t) {
        e != null && (t = new RegExp("\\s*" + t, "g"), e.className = e.className.replace(t, "").trim())
    }

    function d(e, t, n) {
        return n === void 0 && (n = "*"), t = t || document.body, t == null ? [] : (n = n || "*", c("Array", "from", !1, t.querySelectorAll(n + "." + e)))
    }

    function m(e, t) {
        t = v(t);
        var n = document.defaultView.getComputedStyle(e).getPropertyValue(t);
        return n = e.style.getPropertyValue(t), /background-position?/.test(t) && /top|left/.test(n) && (n = "0%"), n
    }

    function p(e, t, n) {
        e.style.setProperty(v(t), n)
    }

    function _(e, t, n, r, o) {
        e = e.styleSheets;
        for (var a = 0; a < e.length; a++) {
            var i;
            if (e[a].ownerNode instanceof HTMLElement && e[a].ownerNode.dataset != null && ((i = e[a].ownerNode.dataset.fbcssmodules) == null ? void 0 : i.indexOf(t)) !== -1 && (i = e[a], i instanceof CSSStyleSheet)) {
                for (var l = 0; l < i.cssRules.length; l++) {
                    var s = i.cssRules[l];
                    if (s instanceof CSSStyleRule && s.selectorText === n) {
                        s.style.setProperty(v(r), o);
                        return
                    }
                }
                i.insertRule(n + "{" + v(r) + ":" + ((s = o) != null ? s : "") + "}", 0)
            }
        }
    }

    function f(r, o, a) {
        var i;
        if (a != null && a.nodeType === 11) {
            var l = a;
            l.host.id != null && t[l.host.id] != null ? i = t[l.host.id] : (l.host.id || (l.host.id = n("guid")()), i = {}, t[l.host.id] = i)
        } else i = e;
        l = !0;
        for (var s = 0, u; u = o[s++];) u in i || (l = !1, i[u] = !0);
        if (!l) {
            u = document.createElement("style"), u.type = "text/css", u.textContent = r;
            var c = "";
            o.forEach(function(e) {
                return c += e + " "
            }), u.setAttribute("data-fbcssmodules", c.trim()), a == null || a === document ? document.getElementsByTagName("head")[0].appendChild(u) : a.appendChild(u)
        }
    }

    function g(e) {
        return !e || !e.parentNode ? null : e.parentNode.removeChild(e)
    }

    function h() {
        var e, t = document.documentElement && document.compatMode == "CSS1Compat" ? document.documentElement : document.body;
        return {
            scrollTop: (t == null ? void 0 : t.scrollTop) || ((e = document.body) == null ? void 0 : e.scrollTop),
            scrollLeft: (t == null ? void 0 : t.scrollLeft) || ((e = document.body) == null ? void 0 : e.scrollLeft),
            width: window.innerWidth ? window.innerWidth : t == null ? void 0 : t.clientWidth,
            height: window.innerHeight ? window.innerHeight : t == null ? void 0 : t.clientHeight
        }
    }
    var y = /[A-Z]/g,
        C = /^\([^-]\)-/,
        b = ["o", "moz", "ms", "webkit"];

    function v(e) {
        e = e.replace(y, "-$&").toLowerCase();
        var t = e.match(C);
        return t && b.indexOf(t[1]) !== -1 && (e = "-" + e), e
    }
    i.getAttr = r, i.getBoolAttr = o, i.html = a, i.containsCss = l, i.addCss = s, i.removeCss = u, i.getByClass = d, i.getStyle = m, i.setStyle = p, i.updateOrAddCssRule = _, i.addCssRules = f, i.remove = g, i.getViewportInfo = h, i.ready = n("sdk.domReady")
}, 98)