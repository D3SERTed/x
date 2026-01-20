__d("IGDMobileNavigationButton.react", ["fbt", "IGDSArrowLeftPanoOutlineIcon.react", "IGDSIconButton.react", "Locale", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Back"),
        d = {
            root: {
                marginInlineEnd: "xbmvrgn",
                $$css: !0
            }
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.onClick,
            a = n,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = u.jsx("span", babelHelpers.extends({}, {
            0: {},
            1: {
                className: "x19jd1h0"
            }
        } [!!o("Locale").isRTL() << 0], {
            children: u.jsx(r("IGDSArrowLeftPanoOutlineIcon.react"), {
                alt: c,
                color: "ig-primary-text",
                size: 24
            })
        })), t[0] = i) : i = t[0];
        var l;
        return t[1] !== a ? (l = u.jsx(r("IGDSIconButton.react"), {
            onClick: a,
            padding: 8,
            xstyle: d.root,
            children: i
        }), t[1] = a, t[2] = l) : l = t[2], l
    }
    l.default = m
}), 226)