__d("XMDSTextPairing.react", ["CDSTextStyleNames", "FBLogger", "XMDSText.react", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            bottomText: {
                marginTop: "xw7yly9",
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                $$css: !0
            },
            topText: {
                marginBottom: "x1yztbdb",
                $$css: !0
            }
        },
        m = {
            headline1Body: {
                marginTop: "x1sy10c2",
                $$css: !0
            },
            headline1Meta: {
                marginTop: "xw7yly9",
                $$css: !0
            },
            headline2Body: {
                marginTop: "x1sy10c2",
                $$css: !0
            },
            headline3Body: {
                marginTop: "xw7yly9",
                $$css: !0
            },
            headline3Meta: {
                marginTop: "x14vqqas",
                $$css: !0
            },
            primaryLabelMeta: {
                marginTop: "x14vqqas",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.bottomText,
            a = t.contentColor,
            i = a === void 0 ? "primaryText" : a,
            l = t.contentMaxLines,
            s = t.contentRef,
            p = t.contentTestid,
            _ = t.contentText,
            f = t.contentTruncationTooltip,
            g = t.headlineColor,
            h = g === void 0 ? "primaryText" : g,
            y = t.headlineId,
            C = t.headlineMaxLines,
            b = t.headlineTestid,
            v = t.headlineText,
            S = t.headlineTruncationTooltip,
            R = t.isPrimaryHeading,
            L = t.isSemanticHeading,
            E = L === void 0 ? !0 : L,
            k = t.testid,
            I = t.textAlign,
            T = I === void 0 ? "start" : I,
            D = t.textPairingStyle,
            x = t.topText,
            $ = t.topTextColor,
            P = $ === void 0 ? "primaryText" : $,
            N = t.xstyle,
            M = c(function() {
                if (x != null && (D === "headline1Body" || D === "headline2Body" || D === "headline3Body")) return u.jsx(r("XMDSText.react"), {
                    color: P,
                    textAlign: T,
                    textStyle: D === "headline3Body" ? "metaEmphasized" : "secondaryLabel",
                    xstyle: d.topText,
                    children: x
                });
                if (x != null) return r("FBLogger")("comet_ui").mustfix('Top text can only be passed in for "headline1Body", "headline2Body" and "headline3Body"')
            }, [T, D, x, P]),
            w = v != null ? u.jsx(r("XMDSText.react"), {
                color: h,
                id: y,
                isPrimaryHeading: R,
                isSemanticHeading: E,
                maxLines: C,
                testid: void 0,
                textAlign: T,
                textStyle: o("CDSTextStyleNames").headlineTextStyleNames[D],
                truncationTooltip: S,
                children: v
            }) : null,
            A = _ != null ? u.jsx(r("XMDSText.react"), {
                color: i,
                maxLines: l,
                ref: s,
                testid: void 0,
                textAlign: T,
                textStyle: o("CDSTextStyleNames").contentTextStyleNames[D],
                truncationTooltip: f,
                xstyle: w != null && m[D],
                children: _
            }) : null,
            F = n != null && D === "headline3Body" ? u.jsx(r("XMDSText.react"), {
                textStyle: "meta",
                xstyle: d.bottomText,
                children: n
            }) : n != null ? r("FBLogger")("comet_ui").mustfix('Bottom text can only be passed in for "headline3Body"') : null;
        return u.jsxs("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(d.root, N), {
            "data-testid": void 0,
            children: [M, w, A, F]
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)