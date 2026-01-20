__d("IGDSDialogHeader.react", ["fbt", "BaseHeading.react", "IGDSArrowLeftOutline24Icon.svg.react", "IGDSChevronIcon.react", "IGDSIcon.react", "IGDSIconButton.react", "IGDSXOutlineIcon.react", "react", "react-compiler-runtime", "shouldUseIGDSPrismDialog"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Back"),
        d = s._( /*BTDS*/ "Close"),
        m = {
            heading: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexGrow: "x1iyjqo2",
                fontSize: "xl565be",
                fontWeight: "xwhw2v2",
                justifyContent: "xl56j7k",
                lineHeight: "x5dp1im",
                textAlign: "x2b8uid",
                $$css: !0
            },
            headingLarge: {
                fontSize: "x1ms8i2q",
                lineHeight: "x1ehagqq",
                $$css: !0
            },
            truncatedHeading: {
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                textOverflow: "xlyipyv",
                whiteSpace: "xuxw1ft",
                $$css: !0
            }
        };

    function p(e) {
        var t = o("react-compiler-runtime").c(26),
            n = e.borderBottom,
            a = e.children,
            i = e.endAdornment,
            l = e.onBack,
            s = e.onClose,
            p = e.size,
            _ = e.startAdornment,
            f = e.truncateText,
            g = n === void 0 ? "default" : n,
            h = p === void 0 ? "default" : p,
            y, C, b;
        if (t[0] !== g || t[1] !== i || t[2] !== l || t[3] !== s || t[4] !== h || t[5] !== _) {
            var v = r("shouldUseIGDSPrismDialog")();
            y = _ != null ? _ : l != null ? v ? u.jsx(r("IGDSIconButton.react"), {
                "aria-label": c,
                onClick: l,
                padding: 0,
                children: u.jsx(r("IGDSIcon.react"), {
                    icon: r("IGDSArrowLeftOutline24Icon.svg.react"),
                    size: 24
                })
            }) : u.jsx(r("IGDSIconButton.react"), {
                "aria-label": c,
                onClick: l,
                children: u.jsx(r("IGDSChevronIcon.react"), {
                    alt: c,
                    direction: "back",
                    size: 18
                })
            }) : null;
            var S = s != null ? v ? u.jsx(r("IGDSIconButton.react"), {
                "aria-label": d,
                onClick: s,
                padding: 0,
                children: u.jsx(r("IGDSXOutlineIcon.react"), {
                    alt: d,
                    size: 24
                })
            }) : u.jsx(r("IGDSIconButton.react"), {
                "aria-label": d,
                onClick: s,
                children: u.jsx(r("IGDSXOutlineIcon.react"), {
                    alt: d,
                    size: 18
                })
            }) : null;
            v ? y == null ? (y = S, C = i) : l != null && s != null ? C = S : C = i : C = S != null ? S : i, b = {
                0: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x11x8uw5"
                },
                4: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x6s0dn4 x1n2wch9 x1hmvnq2 xf7dkkf xv54qhq"
                },
                2: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x11x8uw5 x1ixjvfu x1q0q8m5 xso031l"
                },
                6: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x6s0dn4 x1n2wch9 x1hmvnq2 xf7dkkf xv54qhq x1ixjvfu x1q0q8m5 xso031l"
                },
                1: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s xe98eky"
                },
                5: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x6s0dn4 x1hmvnq2 xf7dkkf xv54qhq xe98eky"
                },
                3: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x1ixjvfu x1q0q8m5 xso031l xe98eky"
                },
                7: {
                    className: "x78zum5 x1q0g3np x1c4vz4f x2lah0s x6s0dn4 x1hmvnq2 xf7dkkf xv54qhq x1ixjvfu x1q0q8m5 xso031l xe98eky"
                }
            } [!!(v && g !== "simple-separator") << 2 | (g === "default" || g === "simple-separator") << 1 | (h === "large") << 0], t[0] = g, t[1] = i, t[2] = l, t[3] = s, t[4] = h, t[5] = _, t[6] = y, t[7] = C, t[8] = b
        } else y = t[6], C = t[7], b = t[8];
        var R;
        t[9] === Symbol.for("react.memo_cache_sentinel") ? (R = {
            className: "x6s0dn4 x78zum5 x19l4sor x1c4vz4f x2lah0s xl56j7k"
        }, t[9] = R) : R = t[9];
        var L;
        t[10] !== y ? (L = u.jsx("div", babelHelpers.extends({}, R, {
            children: y
        })), t[10] = y, t[11] = L) : L = t[11];
        var E = h === "large" && m.headingLarge,
            k = f === !0 && m.truncatedHeading,
            I;
        t[12] !== E || t[13] !== k ? (I = [m.heading, E, k], t[12] = E, t[13] = k, t[14] = I) : I = t[14];
        var T;
        t[15] !== a || t[16] !== I ? (T = u.jsx(r("BaseHeading.react"), {
            xstyle: I,
            children: a
        }), t[15] = a, t[16] = I, t[17] = T) : T = t[17];
        var D;
        t[18] === Symbol.for("react.memo_cache_sentinel") ? (D = {
            className: "x6s0dn4 x78zum5 x19l4sor x1c4vz4f x2lah0s xl56j7k"
        }, t[18] = D) : D = t[18];
        var x;
        t[19] !== C ? (x = u.jsx("div", babelHelpers.extends({}, D, {
            children: C
        })), t[19] = C, t[20] = x) : x = t[20];
        var $;
        return t[21] !== x || t[22] !== b || t[23] !== L || t[24] !== T ? ($ = u.jsxs("div", babelHelpers.extends({}, b, {
            children: [L, T, x]
        })), t[21] = x, t[22] = b, t[23] = L, t[24] = T, t[25] = $) : $ = t[25], $
    }
    l.default = p
}), 226)