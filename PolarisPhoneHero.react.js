__d("PolarisPhoneHero.react", ["CometImage.react", "react", "react-compiler-runtime", "usePolarisDisplayProperties"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            heroImg: {
                height: "x4pkz1m",
                marginLeft: "x14m272y",
                marginInlineStart: null,
                marginInlineEnd: null,
                width: "x14atkfc",
                $$css: !0
            },
            mobileHeroImg: {
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            }
        },
        c = "/images/assets_DO_NOT_HARDCODE/lox_brand/landing-2x.png",
        d = "/images/assets_DO_NOT_HARDCODE/lox_brand/landing-3x.png";

    function m(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.isMobile,
            a = n === void 0 ? !1 : n,
            i = r("usePolarisDisplayProperties")(),
            l = i.pixelRatio,
            m;
        t[0] !== l ? (m = function() {
            return l >= 1.5 ? d : c
        }, t[0] = l, t[1] = m) : m = t[1];
        var p = m,
            _;
        t[2] !== a ? (_ = {
            0: {
                className: "x6s0dn4 x78zum5 xdt5ytf x1iyjqo2 xt7dq6l xl56j7k xm5kwj2"
            },
            1: {
                className: "x6s0dn4 xl56j7k xm6i5cn"
            }
        } [(a === !0) << 0], t[2] = a, t[3] = _) : _ = t[3];
        var f;
        t[4] !== p ? (f = p(), t[4] = p, t[5] = f) : f = t[5];
        var g = a === !0 ? u.mobileHeroImg : u.heroImg,
            h;
        t[6] !== f || t[7] !== g ? (h = s.jsx(r("CometImage.react"), {
            src: f,
            xstyle: g
        }), t[6] = f, t[7] = g, t[8] = h) : h = t[8];
        var y;
        return t[9] !== _ || t[10] !== h ? (y = s.jsx("div", babelHelpers.extends({
            "data-testid": void 0
        }, _, {
            children: h
        })), t[9] = _, t[10] = h, t[11] = y) : y = t[11], y
    }
    l.default = m
}), 98)