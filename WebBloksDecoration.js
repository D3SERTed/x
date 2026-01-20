__d("WebBloksDecoration", ["WebBloksBooleanUtils", "WebBloksDrawable", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = (e || (e = o("react"))).useMemo,
        u = 0,
        c = 3,
        d = 6,
        m = "#000000";

    function p(e, t) {
        var n = o("WebBloksTheme").useTheme().getTheme(),
            a = e.decoration,
            i = e.enabled,
            l = a == null ? void 0 : a.get("background"),
            p = r("WebBloksDrawable")(l, t, e),
            _ = a == null ? void 0 : a.get("border_width"),
            f = s(function() {
                var e = a == null ? void 0 : a.get("border_themed_color"),
                    t = a == null ? void 0 : a.get("border_color");
                return e != null ? o("WebBloksUtils").getRGBColorWithTheme(e, n) : t != null ? o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(t)) : null
            }, [a, n]);
        if (_ != null && f != null) {
            var g = o("WebBloksUtils").toPx(_);
            p.border = g + " solid " + f
        }
        var h = a == null ? void 0 : a.get("shadow_opacity"),
            y = a == null ? void 0 : a.get("shadow_themed_color");
        if (y != null || h != null) {
            var C, b, v, S = m;
            if (y != null) {
                var R = o("WebBloksUtils").getRGBColorWithTheme(y, n),
                    L = o("WebBloksUtils").convertRGBOrHexStringToArr(R),
                    E = L[0],
                    k = L[1],
                    I = L[2],
                    T = L[3],
                    D = T * (h != null ? h : 1);
                S = o("WebBloksUtils").convertRGBArrToString([E, k, I, D])
            }
            var x = (C = a == null ? void 0 : a.get("shadow_offset_width")) != null ? C : u,
                $ = (b = a == null ? void 0 : a.get("shadow_offset_height")) != null ? b : c,
                P = (v = a == null ? void 0 : a.get("shadow_radius")) != null ? v : d;
            p.boxShadow = x + "px " + $ + "px " + P + "px " + S
        }
        var N = a == null ? void 0 : a.get("clipping");
        o("WebBloksBooleanUtils").isTrue(N) && (p.overflow = "hidden"), Object.prototype.hasOwnProperty.call(e, "on_click") && !o("WebBloksBooleanUtils").isFalse(i) && (p.cursor = "pointer", p.pointerEvents = "auto");
        var M = a == null ? void 0 : a.get("corner_radius");
        if (M != null) {
            var w = a == null ? void 0 : a.get("corners_to_apply_radius");
            if (w != null && w.length > 0)
                for (var A of w) switch (A) {
                    case "top_left":
                        p.borderTopLeftRadius = o("WebBloksUtils").toPx(M);
                        break;
                    case "top_right":
                        p.borderTopRightRadius = o("WebBloksUtils").toPx(M);
                        break;
                    case "bottom_right":
                        p.borderBottomRightRadius = o("WebBloksUtils").toPx(M);
                        break;
                    case "bottom_left":
                        p.borderBottomLeftRadius = o("WebBloksUtils").toPx(M);
                        break;
                    default:
                        break
                } else p.borderRadius = o("WebBloksUtils").toPx(M)
        }
        return p
    }
    l.default = p
}), 98)