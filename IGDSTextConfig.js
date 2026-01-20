__d("IGDSTextConfig", ["shouldUseIGDSPrismTypography"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            black: {
                color: "x175jnsf",
                $$css: !0
            },
            button: {
                color: "x173jzuc",
                $$css: !0
            },
            green: {
                color: "x127hrn9",
                $$css: !0
            },
            light: {
                color: "xb88cxz",
                $$css: !0
            },
            link: {
                color: "x7l2uk3",
                $$css: !0
            },
            onMedia: {
                color: "x1g9anri",
                $$css: !0
            },
            orange: {
                color: "x1q64x2m",
                $$css: !0
            },
            primary: {
                color: "x5n08af",
                $$css: !0
            },
            primaryButtonText: {
                color: "x175jnsf",
                $$css: !0
            },
            red: {
                color: "xkmlbd1",
                $$css: !0
            },
            secondary: {
                color: "x1roi4f4",
                $$css: !0
            },
            secondaryTextOnMedia: {
                color: "xpwt95j",
                $$css: !0
            },
            secondaryWhiteText: {
                color: "x1junm5a",
                $$css: !0
            },
            white: {
                color: "x9bdzbf",
                $$css: !0
            }
        },
        s = {
            black: {
                color: "x175jnsf",
                $$css: !0
            },
            button: {
                color: "x1iiplp5",
                $$css: !0
            },
            green: {
                color: "x127hrn9",
                $$css: !0
            },
            light: {
                color: "xb88cxz",
                $$css: !0
            },
            link: {
                color: "x1rpgw6r",
                $$css: !0
            },
            onMedia: {
                color: "x1g9anri",
                $$css: !0
            },
            orange: {
                color: "x1q64x2m",
                $$css: !0
            },
            primary: {
                color: "x5n08af",
                $$css: !0
            },
            primaryButtonText: {
                color: "x175jnsf",
                $$css: !0
            },
            red: {
                color: "xkmlbd1",
                $$css: !0
            },
            secondary: {
                color: "x1roi4f4",
                $$css: !0
            },
            secondaryWhiteText: {
                color: "x1junm5a",
                $$css: !0
            },
            white: {
                color: "x9bdzbf",
                $$css: !0
            }
        },
        u = 300,
        c = 400,
        d = 500,
        m = 600,
        p = 700,
        _ = 800,
        f = 12,
        g = 16,
        h = 18,
        y = 20,
        C = 25,
        b = 30,
        v = 36,
        S = {
            default: {
                fontWeight: "x1iikomf",
                $$css: !0
            }
        },
        R = {
            default: {
                fontWeight: "xk50ysn",
                $$css: !0
            }
        },
        L = {
            default: {
                fontWeight: "xo1l8bm",
                $$css: !0
            }
        },
        E = {
            default: {
                fontWeight: "x1s688f",
                $$css: !0
            }
        },
        k = {
            default: {
                fontWeight: "x1xlr1w8",
                $$css: !0
            }
        },
        I = {
            default: {
                fontWeight: "xuv8nkb",
                $$css: !0
            }
        },
        T = {
            body: {
                fontSize: "xvs91rp",
                $$css: !0
            },
            body2: {
                fontSize: "x1fhwpqd",
                $$css: !0
            },
            footnote: {
                fontSize: "x1fhwpqd",
                $$css: !0
            },
            headline1: {
                fontSize: "xggs18q",
                $$css: !0
            },
            headline2: {
                fontSize: "x133cpev",
                $$css: !0
            },
            headline3: {
                fontSize: "x1ms8i2q",
                $$css: !0
            },
            label: {
                fontSize: "xl565be",
                $$css: !0
            },
            miniscule: {
                fontSize: "x1yxbuor",
                $$css: !0
            },
            title: {
                fontSize: "x1ms8i2q",
                $$css: !0
            }
        },
        D = function() {
            return [0, 0]
        },
        x = function(t) {
            switch (t) {
                case "miniscule":
                    return [2, 3];
                case "footnote":
                    return [2, 3];
                case "body":
                    return [3, 4];
                case "body2":
                    return [2, 3];
                case "label":
                    return [3, 4];
                case "title":
                    return [4, 6];
                case "headline2":
                    return [4, 5];
                case "headline1":
                    return [5, 6];
                case "headline3":
                    return [4, 6]
            }
        },
        $ = {
            default: {
                fontFamily: "x1i0vuye",
                $$css: !0
            },
            prism: {
                fontFamily: "xqfltyo",
                $$css: !0
            }
        };

    function P(t, n, o) {
        t === void 0 && (t = "normal"), n === void 0 && (n = !1), o === void 0 && (o = !1);
        var a = L;
        switch (t) {
            case "light":
                a = S;
                break;
            case "medium":
                a = R;
                break;
            case "semibold":
                a = E;
                break;
            case "bold":
                a = k;
                break;
            case "heavy":
                a = I
        }
        var i = n ? D : x,
            l = o === !0,
            u = r("shouldUseIGDSPrismTypography")(),
            c = u ? s : e;
        return {
            colors: {
                DEPRECATEDGreen: c.green,
                errorOrDestructive: c.red,
                gradientOrange: c.orange,
                link: c.link,
                primaryButton: c.button,
                primaryButtonText: c.primaryButtonText,
                primaryText: c.primary,
                secondaryText: c.secondary,
                secondaryTextOnMedia: c.secondary,
                secondaryWhiteText: c.secondaryWhiteText,
                tertiaryText: c.light,
                textOnMedia: c.onMedia,
                webAlwaysBlack: c.black,
                webAlwaysWhite: c.white
            },
            defaultFontFamily: l ? $.prism : $.default,
            offsets: i,
            styles: {
                body: {
                    lineHeight: h,
                    style: [T.body, a.default]
                },
                body2: {
                    lineHeight: g,
                    style: [T.body2, a.default]
                },
                footnote: {
                    lineHeight: g,
                    style: [T.footnote, a.default]
                },
                headline1: {
                    lineHeight: v,
                    style: [T.headline1, a.default]
                },
                headline2: {
                    lineHeight: b,
                    style: [T.headline2, a.default]
                },
                headline3: {
                    lineHeight: b,
                    style: [T.headline3, a.default]
                },
                label: {
                    lineHeight: y,
                    style: [T.label, a.default]
                },
                miniscule: {
                    lineHeight: f,
                    style: [T.miniscule, a.default]
                },
                title: {
                    lineHeight: C,
                    style: [T.title, a.default]
                }
            }
        }
    }
    l.createIGDSTextConfig = P
}), 98)