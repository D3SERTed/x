__d("PolarisSearchBoxTextInput.react", ["fbt", "getTextDirection", "gkx", "one-trace", "polarisGetAppPlatform", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = u,
        m = d.useEffect,
        p = d.useRef,
        _ = d.useState,
        f = {
            rootRefresh: {
                WebkitAppearance: "x1lugfcp",
                backgroundColor: "xnz67gz",
                borderStartStartRadius: "x1rsuxf0",
                borderStartEndRadius: "xcgujcq",
                borderEndEndRadius: "x1igtfuo",
                borderEndStartRadius: "x13up0n2",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                boxSizing: "x9f619",
                color: "x5n08af",
                fontSize: "xl565be",
                height: "x5yr21d",
                outline: "x1a2a7pz",
                paddingTop: "x1y1aw1k",
                paddingInlineEnd: "xv54qhq",
                paddingBottom: "xwib8y2",
                paddingInlineStart: "xf7dkkf",
                textAlign: "x1yc453h",
                width: "xh8yej3",
                zIndex: "xhtitgo",
                "::placeholder_backgroundColor": "x1sj87d8",
                "::placeholder_color": "xs3hnx8",
                "::placeholder_fontSize": "x1dbmdqj",
                "::placeholder_fontWeight": "x143jofa",
                "::placeholder_opacity": "x7xwk5j",
                $$css: !0
            },
            switchFont: {
                fontSize: "xl565be",
                $$css: !0
            }
        };

    function g(t) {
        var n = o("react-compiler-runtime").c(27),
            a = t.autoFocus,
            i = t.backgroundClick,
            l = t.inactiveClick,
            u = t.onBlur,
            d = t.onChange,
            g = t.onFocus,
            h = t.onKeyDown,
            y = t.placeholder,
            C = t.setBackgroundClick,
            b = t.setInactiveClick,
            v = t.value,
            S = t.xstyle,
            R = a === void 0 ? !1 : a,
            L = _(!1),
            E = L[0],
            k = L[1],
            I = p(null),
            T = p(null),
            D, x;
        n[0] !== i || n[1] !== l || n[2] !== C || n[3] !== b ? (D = function() {
            var e = I.current;
            e != null && (l && (e.select(), b(!1)), i && (e.blur(), C(!1)))
        }, x = [i, l, C, b], n[0] = i, n[1] = l, n[2] = C, n[3] = b, n[4] = D, n[5] = x) : (D = n[4], x = n[5]), m(D, x);
        var $, P;
        n[6] !== E ? ($ = function() {
            E && window.requestAnimationFrame(function() {
                k(!1)
            })
        }, P = [E], n[6] = E, n[7] = $, n[8] = P) : ($ = n[7], P = n[8]), m($, P);
        var N;
        n[9] === Symbol.for("react.memo_cache_sentinel") ? (N = function(t) {
            I.current = t, r("gkx")("32994") && (t != null ? T.current = r("one-trace").trackTypingPerf(t, "SearchBoxTextInput") : T.current != null && (T.current(), T.current = null))
        }, n[9] = N) : N = n[9];
        var M = N,
            w;
        n[10] === Symbol.for("react.memo_cache_sentinel") ? (w = function() {
            o("polarisGetAppPlatform").isIOS() && k(!0)
        }, n[10] = w) : w = n[10];
        var A = w,
            F;
        n[11] !== v ? (F = r("getTextDirection")(v), n[11] = v, n[12] = F) : F = n[12];
        var O = F,
            B;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (B = s._( /*BTDS*/ "Search input"), n[13] = B) : B = n[13];
        var W;
        n[14] !== E || n[15] !== S ? (W = (e || (e = r("stylex"))).props(f.rootRefresh, E && f.switchFont, S), n[14] = E, n[15] = S, n[16] = W) : W = n[16];
        var q;
        return n[17] !== R || n[18] !== u || n[19] !== d || n[20] !== g || n[21] !== h || n[22] !== y || n[23] !== W || n[24] !== O || n[25] !== v ? (q = c.jsx("input", babelHelpers.extends({
            "aria-label": B,
            autoCapitalize: "none",
            autoFocus: R
        }, W, {
            dir: O,
            onBlur: u,
            onChange: d,
            onFocus: g,
            onKeyDown: h,
            onMouseDown: A,
            placeholder: y,
            ref: M,
            type: "text",
            value: v
        })), n[17] = R, n[18] = u, n[19] = d, n[20] = g, n[21] = h, n[22] = y, n[23] = W, n[24] = O, n[25] = v, n[26] = q) : q = n[26], q
    }
    l.default = g
}), 226)