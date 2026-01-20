__d("WebBloksDrawable", ["WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useMemo,
        d = s.useState;

    function m(e) {
        return [1, void 0, !0].includes(e)
    }

    function p(e, t, n) {
        n === void 0 && (n = {});
        var r = _(e),
            o = f(e, t, n);
        return c(function() {
            return babelHelpers.extends({}, r, o)
        }, [r, o])
    }

    function _(e) {
        var t = o("WebBloksTheme").useTheme().getTheme();
        return c(function() {
            if (!e) return {};
            var n = h(t, e);
            return n == null ? {} : {
                background: n
            }
        }, [e, t])
    }

    function f(e, t, n) {
        n === void 0 && (n = {});
        var r = o("WebBloksTheme").useTheme().getTheme(),
            a = d(m(n.enabled) ? "default" : "disabled"),
            i = a[0],
            l = a[1];
        return u(function() {
            l(m(n.enabled) ? "default" : "disabled")
        }, [n.enabled]), u(function() {
            var r = t.current;
            if (r == null) return;

            function o() {
                l("pressed");

                function e() {
                    l("default"), document.removeEventListener("mouseup", e), document.removeEventListener("touchend", e)
                }
                document.addEventListener("mouseup", e), document.addEventListener("touchend", e)
            }
            return m(n.enabled) && (e == null ? void 0 : e.styleId) === "bk.components.StateDrawable" && y(e, "pressed") && (r.addEventListener("mousedown", o), r.addEventListener("touchstart", o)),
                function() {
                    r.removeEventListener("mousedown", o), r.removeEventListener("touchstart", o)
                }
        }, [e, n.enabled, t]), c(function() {
            if ((e == null ? void 0 : e.styleId) === "bk.components.StateDrawable") {
                var t = C(r, e, i);
                return {
                    background: t != null ? t : void 0
                }
            }
            return {}
        }, [r, e, i])
    }
    var g = {
        top_to_bottom: "180deg",
        left_to_right: "90deg",
        bottom_left_to_top_right: "45deg",
        top_left_to_bottom_right: "135deg"
    };

    function h(e, t) {
        switch (t.styleId) {
            case "bk.components.ColorDrawable": {
                var n = t.get("color");
                if (n == null) break;
                return o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(n))
            }
            case "bk.components.ThemedColorDrawable": {
                var r = t.get("color");
                if (r == null) break;
                return o("WebBloksUtils").getRGBColorWithTheme(r, e)
            }
            case "bk.components.GradientDrawable": {
                var a = t.get("orientation"),
                    i = t.get("begin_color"),
                    l = t.get("middle_color"),
                    s = t.get("end_color"),
                    u = "";
                return a != null && (u += g[a] + ","), i != null && (u += o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(i)) + ","), l != null && (u += o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(l)) + ","), s != null && (u += o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(s))), "linear-gradient(" + u + ")"
            }
            case "bk.components.GradientThemedColorDrawable": {
                var c = t.get("orientation"),
                    d = t.get("begin_color"),
                    m = t.get("middle_color"),
                    p = t.get("end_color"),
                    _ = "";
                return c != null && (_ += g[c] + ","), d != null && (_ += o("WebBloksUtils").getRGBColorWithTheme(d, e) + ","), m != null && (_ += o("WebBloksUtils").getRGBColorWithTheme(m, e) + ","), p != null && (_ += o("WebBloksUtils").getRGBColorWithTheme(p, e)), "linear-gradient(" + _ + ")"
            }
            default:
                return null
        }
    }

    function y(e, t) {
        var n, r = (n = e == null ? void 0 : e.get("state_items")) != null ? n : [];
        return r.some(function(e) {
            return e.get("state") === t
        })
    }

    function C(e, t, n) {
        var r = t.get("state_items");
        for (var o of r)
            if (o.get("state") === n) return h(e, o.get("drawable"));
        return null
    }
    l.default = p
}), 98)