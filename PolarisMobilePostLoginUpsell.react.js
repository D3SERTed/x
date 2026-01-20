__d("PolarisMobilePostLoginUpsell.react", ["fbt", "ix", "BaseModal.react", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "PolarisAppInstallStrings", "qex", "react", "react-compiler-runtime", "usePolarisOpenApp"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = {
            mobilePostLogin: {
                bottom: "x1ey2m1c",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "xixxii4",
                top: "x13vifvy",
                $$css: !0
            }
        },
        m = s._( /*BTDS*/ "Taking a break from the app?"),
        p = s._( /*BTDS*/ "Jump back in when you're ready with notification controls and screen time limits that work for you."),
        _ = s._( /*BTDS*/ "Set controls for your app experience"),
        f = s._( /*BTDS*/ "Adjust screen time limits and notification controls so you can keep up without the distractions."),
        g = s._( /*BTDS*/ "Get a better experience in the app"),
        h = s._( /*BTDS*/ "Take breaks with screen time limits and notification controls - only available in the app.");

    function y(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.handleContinueBrowserClick,
            a = r("usePolarisOpenApp")(),
            i;
        if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
            var l, y = (l = r("qex")._("4280")) != null ? l : "A";
            i = function() {
                return y === "A" ? {
                    description: p,
                    title: m
                } : y === "B" ? {
                    description: f,
                    title: _
                } : y === "C" ? {
                    description: h,
                    title: g
                } : void 0
            }, t[0] = i
        } else i = t[0];
        var C = i,
            b;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (b = c.jsx(r("IGCoreImage.react"), {
            alt: "Instagram splash glyph Icon",
            src: {
                light: u("879111")
            }
        }), t[1] = b) : b = t[1];
        var v;
        if (t[2] === Symbol.for("react.memo_cache_sentinel")) {
            var S;
            v = c.jsx(r("IGDSText.react"), {
                color: "webAlwaysBlack",
                size: "headline1",
                textAlign: "center",
                weight: "semibold",
                zeroMargin: !0,
                children: (S = C()) == null ? void 0 : S.title
            }), t[2] = v
        } else v = t[2];
        var R;
        if (t[3] === Symbol.for("react.memo_cache_sentinel")) {
            var L;
            R = c.jsxs(r("IGDSBox.react"), {
                rowGap: 2,
                children: [v, c.jsx(r("IGDSText.react"), {
                    color: "webAlwaysBlack",
                    textAlign: "center",
                    zeroMargin: !0,
                    children: (L = C()) == null ? void 0 : L.description
                })]
            }), t[3] = R
        } else R = t[3];
        var E;
        t[4] !== a ? (E = c.jsx(r("IGDSButton.react"), {
            fullWidth: !0,
            label: o("PolarisAppInstallStrings").OPEN_APP,
            onClick: function() {
                return a()
            },
            size: "large"
        }), t[4] = a, t[5] = E) : E = t[5];
        var k;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (k = s._( /*BTDS*/ "Continue in browser"), t[6] = k) : k = t[6];
        var I;
        t[7] !== n ? (I = c.jsx(r("IGDSButton.react"), {
            display: "block",
            label: k,
            onClick: n,
            variant: "primary_link"
        }), t[7] = n, t[8] = I) : I = t[8];
        var T;
        return t[9] !== E || t[10] !== I ? (T = c.jsx(r("BaseModal.react"), {
            stackingBehavior: "above-everything",
            children: c.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                color: "alwaysWhite",
                height: "100%",
                justifyContent: "center",
                width: "100%",
                xstyle: d.mobilePostLogin,
                children: c.jsxs(r("IGDSBox.react"), {
                    alignItems: "center",
                    rowGap: 6,
                    width: 320,
                    children: [b, R, c.jsxs(r("IGDSBox.react"), {
                        rowGap: 4,
                        width: "100%",
                        children: [E, I]
                    })]
                })
            })
        }), t[9] = E, t[10] = I, t[11] = T) : T = t[11], T
    }
    l.default = y
}), 226)