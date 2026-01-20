__d("IGDSTextPairing.react", ["IGDSText.react", "getIGDSTextHierarchyStyle", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            item: {
                marginBottom: "xu06os2",
                marginTop: "x1ok221b",
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                marginBottom: "xz62fqu",
                marginTop: "x16ldp7u",
                $$css: !0
            }
        },
        d = {
            operational: {
                marginBottom: "x1wsgfga",
                marginTop: "x9otpla",
                $$css: !0
            },
            promotional: {
                marginBottom: "x1wsgfga",
                marginTop: "x9otpla",
                $$css: !0
            }
        },
        m = {
            operational: {
                marginBottom: "x1e56ztr",
                marginTop: "x1xmf6yo",
                $$css: !0
            },
            promotional: {
                marginBottom: "x1e56ztr",
                marginTop: "x1xmf6yo",
                $$css: !0
            }
        };

    function p(t) {
        "use no forget";
        var n = t.body,
            o = t.bodyColor,
            a = o === void 0 ? "primaryText" : o,
            i = t.bodyLineLimit,
            l = t.dir,
            s = l === void 0 ? "auto" : l,
            p = t.headline,
            _ = t.headlineColor,
            f = _ === void 0 ? "primaryText" : _,
            g = t.headlineLineLimit,
            h = t.headlineTestid,
            y = t.level,
            C = t.meta,
            b = t.metaColor,
            v = b === void 0 ? "secondaryText" : b,
            S = t.metaLineLimit,
            R = t.metaLocation,
            L = R === void 0 ? "below" : R,
            E = t.metaTestID,
            k = t.testid,
            I = t.textAlign,
            T = I === void 0 ? "start" : I,
            D = r("getIGDSTextHierarchyStyle")(y),
            x = D.bodyType,
            $ = D.headlineType,
            P = D.metaType,
            N = (e || (e = r("stylex")))(c.item, m[y]),
            M = p != null && u.jsx("div", {
                className: N,
                children: u.jsx(r("IGDSText.react"), {
                    color: f,
                    dir: s,
                    maxLines: g,
                    size: $,
                    testid: void 0,
                    textAlign: T,
                    weight: "bold",
                    children: p
                })
            }),
            w = C != null && u.jsx("div", {
                className: N,
                children: u.jsx(r("IGDSText.react"), {
                    color: v,
                    dir: s,
                    maxLines: S,
                    size: P,
                    testid: void 0,
                    textAlign: T,
                    children: C
                })
            });
        return u.jsxs("div", babelHelpers.extends({}, e.props(c.root, d[y]), {
            "data-testid": void 0,
            children: [L === "above" && w, M, n != null && u.jsx("div", {
                className: N,
                children: u.jsx(r("IGDSText.react"), {
                    color: a,
                    dir: s,
                    maxLines: i,
                    size: x,
                    textAlign: T,
                    children: n
                })
            }), L === "below" && w]
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)