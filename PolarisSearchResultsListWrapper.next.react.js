__d("PolarisSearchResultsListWrapper.next.react", ["PolarisActiveSearchContext.react", "PolarisSearchResultDisplayTypes", "gkx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.children,
            a = u(o("PolarisActiveSearchContext.react").PolarisActiveSearchContext),
            i = a.resultDisplayType,
            l = i === r("PolarisSearchResultDisplayTypes").Popover,
            c = i === r("PolarisSearchResultDisplayTypes").Page,
            d;
        t[0] !== l ? (d = {
            0: {},
            1: {
                className: "x6s0dn4 x78zum5 xdt5ytf x5yr21d x1odjw0f x1n2onr6 xh8yej3"
            }
        } [!l << 0], t[0] = l, t[1] = d) : d = t[1];
        var m;
        t[2] !== c || t[3] !== l ? (m = {
            0: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f xocp1fn"
            },
            4: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f x6gu519 xt2sadw xocp1fn"
            },
            2: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f xh8yej3 xocp1fn"
            },
            6: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f x6gu519 xt2sadw xh8yej3 xocp1fn"
            },
            1: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f x1y1aw1k"
            },
            5: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f x6gu519 xt2sadw x1y1aw1k"
            },
            3: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f xh8yej3 x1y1aw1k"
            },
            7: {
                className: "x9f619 x78zum5 xdt5ytf x1iyjqo2 x6ikm8r x1odjw0f x6gu519 xt2sadw xh8yej3 x1y1aw1k"
            }
        } [!!(r("gkx")("25323") === !0 && l) << 2 | !l << 1 | !!c << 0], t[2] = c, t[3] = l, t[4] = m) : m = t[4];
        var p;
        t[5] !== n || t[6] !== m ? (p = s.jsx("div", babelHelpers.extends({}, m, {
            children: n
        })), t[5] = n, t[6] = m, t[7] = p) : p = t[7];
        var _;
        return t[8] !== d || t[9] !== p ? (_ = s.jsx("div", babelHelpers.extends({}, d, {
            children: p
        })), t[8] = d, t[9] = p, t[10] = _) : _ = t[10], _
    }
    l.default = c
}), 98)