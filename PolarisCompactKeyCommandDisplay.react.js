__d("PolarisCompactKeyCommandDisplay.react", ["fbt", "ix", "CometKeyCommandUtilsContext", "CometRow.react", "CometRowItem.react", "FDSCircleButton.react", "FDSText.react", "FocusWithinHandler.react", "KeyInfoList.react", "fbicon", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = e,
        m = d.useContext,
        p = d.useEffect,
        _ = d.useRef,
        f = d.useState;

    function g(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.onHide,
            a = _(!1),
            i = _(!1),
            l = f(null),
            d = l[0],
            g = l[1],
            h = m(r("CometKeyCommandUtilsContext")),
            y, C;
        t[0] !== d || t[1] !== h ? (y = function() {
            var e = h && h.addObserver;
            if (e) {
                var t = e(function(e) {
                    if (e.type === "update") {
                        if (i.current) return;
                        var n = t.getActiveCommands();
                        n !== d && g(n);
                        return
                    }
                });
                return a.current || (g(t.getActiveCommands()), a.current = !0), (function() {
                    t.remove()
                })
            }
        }, C = [d, i, h], t[0] = d, t[1] = h, t[2] = y, t[3] = C) : (y = t[2], C = t[3]), p(y, C);
        var b;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (b = {
            className: "x1ey2m1c x9f619 xtijo5x x889kno x2vl965 x1a8lsjc xe2zdcy xixxii4 x1fwfoet xzkaem6"
        }, t[4] = b) : b = t[4];
        var v, S;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (v = s._( /*BTDS*/ "Related keyboard shortcuts"), S = {
            className: "x1ve1bff x1obq294 x5a5i1n xde0f50 x15x8krk x104qc98 x9f619 xzsf02u x78zum5 xh8yej3"
        }, t[5] = v, t[6] = S) : (v = t[5], S = t[6]);
        var R, L, E, k;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (R = function() {
            i.current = !1
        }, L = function() {
            i.current = !0
        }, E = {
            className: "xh8yej3"
        }, k = {
            className: "x80vd3b x1q0q8m5 xso031l x889kno xv54qhq x1a8lsjc xf7dkkf"
        }, t[7] = R, t[8] = L, t[9] = E, t[10] = k) : (R = t[7], L = t[8], E = t[9], k = t[10]);
        var I;
        t[11] === Symbol.for("react.memo_cache_sentinel") ? (I = {
            className: "x6s0dn4 x78zum5 x6prxxf xh8yej3 x1s688f"
        }, t[11] = I) : I = t[11];
        var T, D;
        t[12] === Symbol.for("react.memo_cache_sentinel") ? (T = c.jsx(r("CometRow.react"), {
            paddingHorizontal: 0,
            paddingTop: 0,
            verticalAlign: "center",
            children: c.jsx(r("CometRowItem.react"), {
                children: c.jsx(r("FDSText.react"), {
                    isSemanticHeading: !0,
                    type: "headlineEmphasized3",
                    children: s._( /*BTDS*/ "Related keyboard shortcuts")
                })
            })
        }), D = c.jsx("div", {
            className: "x1iyjqo2"
        }), t[12] = T, t[13] = D) : (T = t[12], D = t[13]);
        var x, $;
        t[14] === Symbol.for("react.memo_cache_sentinel") ? (x = s._( /*BTDS*/ "Close"), $ = o("fbicon")._(u("478231"), 12), t[14] = x, t[15] = $) : (x = t[14], $ = t[15]);
        var P;
        t[16] !== n ? (P = c.jsx("div", babelHelpers.extends({}, k, {
            id: "pinned-key-command-display-title",
            children: c.jsxs("div", babelHelpers.extends({}, I, {
                children: [T, D, c.jsx(r("CometRow.react"), {
                    paddingHorizontal: 0,
                    paddingTop: 0,
                    spacing: 8,
                    verticalAlign: "center",
                    children: c.jsx(r("CometRowItem.react"), {
                        children: c.jsx(r("FDSCircleButton.react"), {
                            "aria-label": x,
                            icon: $,
                            onPress: n,
                            size: 24
                        })
                    })
                })]
            }))
        })), t[16] = n, t[17] = P) : P = t[17];
        var N, M;
        t[18] === Symbol.for("react.memo_cache_sentinel") ? (N = {
            className: "xyamay9 xv54qhq x1l90r2v xf7dkkf"
        }, M = {
            className: "xyorhqc"
        }, t[18] = N, t[19] = M) : (N = t[18], M = t[19]);
        var w, A;
        t[20] === Symbol.for("react.memo_cache_sentinel") ? (w = c.jsx("div", babelHelpers.extends({}, M, {
            id: "pinned-key-command-display-description",
            children: c.jsx(r("FDSText.react"), {
                type: "meta3",
                children: s._( /*BTDS*/ "These shortcuts relate to what you're doing. They will change as you use Instagram.")
            })
        })), A = {
            className: "x78zum5 x1iyjqo2 x1a02dak x6prxxf xk50ysn"
        }, t[20] = w, t[21] = A) : (w = t[20], A = t[21]);
        var F;
        t[22] !== d ? (F = c.jsxs("div", babelHelpers.extends({}, N, {
            children: [w, c.jsx("ul", babelHelpers.extends({}, A, {
                children: c.jsx(r("KeyInfoList.react"), {
                    commands: d,
                    hideSingleCharKeys: !1,
                    isFullTable: !1
                })
            }))]
        })), t[22] = d, t[23] = F) : F = t[23];
        var O;
        return t[24] !== P || t[25] !== F ? (O = c.jsx("div", babelHelpers.extends({}, b, {
            children: c.jsx("div", babelHelpers.extends({
                "aria-describedby": "pinned-key-command-display-description",
                "aria-label": v
            }, S, {
                role: "dialog",
                children: c.jsx(r("FocusWithinHandler.react"), {
                    onBlurWithin: R,
                    onFocusWithin: L,
                    children: c.jsxs("div", babelHelpers.extends({}, E, {
                        children: [P, F]
                    }))
                })
            }))
        })), t[24] = P, t[25] = F, t[26] = O) : O = t[26], O
    }
    l.default = g
}), 226)