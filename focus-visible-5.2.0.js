__d("focus-visible-5.2.0", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        (function(t, n) {
            n()
        })(this, (function() {
            function e(e) {
                var t = !0,
                    n = !1,
                    r = null,
                    o = {
                        text: !0,
                        search: !0,
                        url: !0,
                        tel: !0,
                        email: !0,
                        password: !0,
                        number: !0,
                        date: !0,
                        month: !0,
                        week: !0,
                        time: !0,
                        datetime: !0,
                        "datetime-local": !0
                    };

                function a(e) {
                    return !!(e && e !== document && e.nodeName !== "HTML" && e.nodeName !== "BODY" && "classList" in e && "contains" in e.classList)
                }

                function i(e) {
                    var t = e.type,
                        n = e.tagName;
                    return !!(n === "INPUT" && o[t] && !e.readOnly || n === "TEXTAREA" && !e.readOnly || e.isContentEditable)
                }

                function l(e) {
                    e.classList.contains("focus-visible") || (e.classList.add("focus-visible"), e.setAttribute("data-focus-visible-added", ""))
                }

                function s(e) {
                    e.hasAttribute("data-focus-visible-added") && (e.classList.remove("focus-visible"), e.removeAttribute("data-focus-visible-added"))
                }

                function u(n) {
                    n.metaKey || n.altKey || n.ctrlKey || (a(e.activeElement) && l(e.activeElement), t = !0)
                }

                function c(e) {
                    t = !1
                }

                function d(e) {
                    a(e.target) && (t || i(e.target)) && l(e.target)
                }

                function m(e) {
                    a(e.target) && (e.target.classList.contains("focus-visible") || e.target.hasAttribute("data-focus-visible-added")) && (n = !0, window.clearTimeout(r), r = window.setTimeout(function() {
                        n = !1
                    }, 100), s(e.target))
                }

                function p(e) {
                    document.visibilityState === "hidden" && (n && (t = !0), _())
                }

                function _() {
                    document.addEventListener("mousemove", g), document.addEventListener("mousedown", g), document.addEventListener("mouseup", g), document.addEventListener("pointermove", g), document.addEventListener("pointerdown", g), document.addEventListener("pointerup", g), document.addEventListener("touchmove", g), document.addEventListener("touchstart", g), document.addEventListener("touchend", g)
                }

                function f() {
                    document.removeEventListener("mousemove", g), document.removeEventListener("mousedown", g), document.removeEventListener("mouseup", g), document.removeEventListener("pointermove", g), document.removeEventListener("pointerdown", g), document.removeEventListener("pointerup", g), document.removeEventListener("touchmove", g), document.removeEventListener("touchstart", g), document.removeEventListener("touchend", g)
                }

                function g(e) {
                    e.target.nodeName && e.target.nodeName.toLowerCase() === "html" || (t = !1, f())
                }
                document.addEventListener("keydown", u, !0), document.addEventListener("mousedown", c, !0), document.addEventListener("pointerdown", c, !0), document.addEventListener("touchstart", c, !0), document.addEventListener("visibilitychange", p, !0), _(), e.addEventListener("focus", d, !0), e.addEventListener("blur", m, !0), e.nodeType === Node.DOCUMENT_FRAGMENT_NODE && e.host ? e.host.setAttribute("data-js-focus-visible", "") : e.nodeType === Node.DOCUMENT_NODE && (document.documentElement.classList.add("js-focus-visible"), document.documentElement.setAttribute("data-js-focus-visible", ""))
            }
            if (typeof window != "undefined" && typeof document != "undefined") {
                window.applyFocusVisiblePolyfill = e;
                var t;
                try {
                    t = new CustomEvent("focus-visible-polyfill-ready")
                } catch (e) {
                    t = document.createEvent("CustomEvent"), t.initCustomEvent("focus-visible-polyfill-ready", !1, !1, {})
                }
                window.dispatchEvent(t)
            }
            typeof document != "undefined" && e(document)
        }))
    }
    var u = !1;

    function c() {
        return u || (u = !0, s()), l.exports
    }

    function d(e) {
        switch (e) {
            case void 0:
                return c();
            case "/dist/focus-visible":
                return c()
        }
    }
    a.exports = d
}), null)