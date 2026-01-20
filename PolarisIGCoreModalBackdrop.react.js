__d("PolarisIGCoreModalBackdrop.react", ["BasePortal.react", "Keys", "react", "react-compiler-runtime", "stylex", "usePolarisFocusTrap"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            dark: {
                backgroundColor: "xqol439",
                $$css: !0
            },
            forceTop: {
                zIndex: "x1rozsjd",
                $$css: !0
            },
            invisible: {
                display: "x1s85apg",
                $$css: !0
            },
            justifyAround: {
                justifyContent: "x1l1ennw",
                $$css: !0
            },
            justifyCenter: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            justifyEnd: {
                justifyContent: "x13a6bvl",
                $$css: !0
            },
            justifyStart: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            },
            overflowHidden: {
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                backgroundColor: "xx2ajgn",
                bottom: "x1ey2m1c",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                overflowY: "x1odjw0f",
                position: "xixxii4",
                top: "x13vifvy",
                zIndex: "x11uqc5h",
                $$css: !0
            }
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(18),
            a = t.children,
            i = t.color,
            l = t.isCriticalToPrivacyControls,
            s = t.isVisible,
            d = t.justifyContent,
            m = t.onClose,
            p = t.onTouchEnd,
            _ = t.onTouchStart,
            f = t.overflow,
            g = i === void 0 ? "default" : i,
            h = l === void 0 ? !1 : l,
            y = s === void 0 ? !0 : s,
            C = d === void 0 ? "space-around" : d,
            b = f === void 0 ? "scroll" : f,
            v;
        n[0] !== m ? (v = function(t) {
            m && t.target === t.currentTarget && m()
        }, n[0] = m, n[1] = v) : v = n[1];
        var S = v,
            R;
        n[2] !== m ? (R = function(t) {
            m && t.which === r("Keys").ESC && m()
        }, n[2] = m, n[3] = R) : R = n[3];
        var L = R,
            E;
        n[4] !== g || n[5] !== h || n[6] !== y || n[7] !== C || n[8] !== b ? (E = (e || (e = r("stylex")))(c.root, g === "dark" && c.dark, C === "space-around" && c.justifyAround, C === "center" && c.justifyCenter, C === "flex-end" && c.justifyEnd, C === "flex-start" && c.justifyStart, b === "hidden" && c.overflowHidden, y === !1 && c.invisible, h === !0 && c.forceTop), n[4] = g, n[5] = h, n[6] = y, n[7] = C, n[8] = b, n[9] = E) : E = n[9];
        var k = E,
            I = r("usePolarisFocusTrap")(),
            T;
        return n[10] !== a || n[11] !== I || n[12] !== S || n[13] !== L || n[14] !== p || n[15] !== _ || n[16] !== k ? (T = u.jsx(r("BasePortal.react"), {
            children: u.jsx("div", {
                className: k,
                onKeyDown: L,
                onMouseDown: S,
                onTouchEnd: p,
                onTouchStart: _,
                ref: I,
                role: "presentation",
                children: a
            })
        }), n[10] = a, n[11] = I, n[12] = S, n[13] = L, n[14] = p, n[15] = _, n[16] = k, n[17] = T) : T = n[17], T
    }
    l.default = d
}), 98)