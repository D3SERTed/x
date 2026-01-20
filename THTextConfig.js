__d("THTextConfig", [], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            alwaysBlack: {
                color: "x1p6odiv",
                $$css: !0
            },
            alwaysWhite: {
                color: "x14ctfv",
                $$css: !0
            },
            beta: {
                color: "x1mpclbd",
                $$css: !0
            },
            brandHighlighted: {
                color: "x4d59ch",
                $$css: !0
            },
            charcoal: {
                color: "xc82ewx",
                $$css: !0
            },
            disabled: {
                color: "xuysnkq",
                $$css: !0
            },
            errorOrDestructive: {
                color: "xhci195",
                $$css: !0
            },
            likedText: {
                color: "x1mked70",
                $$css: !0
            },
            link: {
                color: "x1pwva54",
                $$css: !0
            },
            primary: {
                color: "xw2npq5",
                $$css: !0
            },
            secondary: {
                color: "xhgddhk",
                $$css: !0
            }
        },
        s = 400,
        u = 600,
        c = 700,
        d = 800,
        m = {
            default: {
                fontWeight: "xo1l8bm",
                $$css: !0
            }
        },
        p = {
            default: {
                fontWeight: "x1s688f",
                $$css: !0
            }
        },
        _ = {
            default: {
                fontWeight: "x1xlr1w8",
                $$css: !0
            }
        },
        f = {
            default: {
                fontWeight: "xuv8nkb",
                $$css: !0
            }
        },
        g = {
            body1: {
                fontSize: "xjohtrz",
                $$css: !0
            },
            body2: {
                fontSize: "xmd891q",
                $$css: !0
            },
            display: {
                fontSize: "x1vravhs",
                $$css: !0
            },
            footnote: {
                fontSize: "x1fhwpqd",
                $$css: !0
            },
            heading1: {
                fontSize: "x1kd8h9g",
                $$css: !0
            },
            heading2: {
                fontSize: "x133cpev",
                $$css: !0
            },
            label: {
                fontSize: "xl565be",
                $$css: !0
            },
            subtitle: {
                fontSize: "x1ju8cih",
                $$css: !0
            },
            title: {
                fontSize: "x1ms8i2q",
                $$css: !0
            }
        },
        h = function() {
            return [0, 0]
        },
        y = function(t) {
            switch (t) {
                case "footnote":
                    return [2, 1];
                case "body1":
                    return [3, 4];
                case "body2":
                    return [3, 4];
                case "label":
                    return [3, 4];
                case "subtitle":
                    return [3, 4];
                case "title":
                    return [4, 6];
                case "heading2":
                    return [5, 6];
                case "heading1":
                    return [5, 6];
                case "display":
                    return [5, 6]
            }
        },
        C = {
            default: {
                fontFamily: "x1i0vuye",
                $$css: !0
            },
            defaultWithInstagramLogo: {
                fontFamily: "x1ep9g4n",
                $$css: !0
            },
            instagramSans: {
                fontFamily: "xnh215r",
                $$css: !0
            },
            serif: {
                fontFamily: "xfbp3kx",
                $$css: !0
            }
        };

    function b(t, n, r) {
        t === void 0 && (t = "normal"), n === void 0 && (n = !1), r === void 0 && (r = "default");
        var o = g,
            a = m;
        switch (t) {
            case "semibold":
                a = p;
                break;
            case "bold":
                a = _;
                break;
            case "heavy":
                a = f
        }
        var i = C.default;
        switch (r) {
            case "instagramSans":
                i = C.instagramSans;
                break;
            case "defaultWithInstagramLogo":
                i = C.defaultWithInstagramLogo;
                break;
            case "serif":
                i = C.serif;
                break
        }
        var l = n ? y : h;
        return {
            colors: {
                alwaysBlack: e.alwaysBlack,
                alwaysWhite: e.alwaysWhite,
                beta: e.beta,
                brandHighlightedText: e.brandHighlighted,
                charcoal: e.charcoal,
                destructive: e.errorOrDestructive,
                disabled: e.disabled,
                likedText: e.likedText,
                link: e.link,
                primary: e.primary,
                secondary: e.secondary
            },
            defaultFontFamily: i,
            offsets: l,
            styles: {
                body1: {
                    lineHeight: "1.4",
                    style: [o.body1, a.default]
                },
                body2: {
                    lineHeight: "1.4",
                    style: [o.body2, a.default]
                },
                display: {
                    lineHeight: "1.15",
                    style: [o.display, a.default]
                },
                footnote: {
                    lineHeight: "1.4",
                    style: [o.footnote, a.default]
                },
                heading1: {
                    lineHeight: "1.4",
                    style: [o.heading1, a.default]
                },
                heading2: {
                    lineHeight: "1.4",
                    style: [o.heading2, a.default]
                },
                label: {
                    lineHeight: "1.3125",
                    style: [o.label, a.default]
                },
                subtitle: {
                    lineHeight: "1.5",
                    style: [o.subtitle, a.default]
                },
                title: {
                    lineHeight: "1.25",
                    style: [o.title, a.default]
                }
            }
        }
    }
    l.createTHTextConfig = b
}), 98)