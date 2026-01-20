__d("BaseHeading.react", ["BaseHeadingContext", "BaseTextContext", "FBLogger", "XPlatReactUserAgent", "gkx", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = r("XPlatReactUserAgent").isBrowser("Chrome < 83") || r("XPlatReactUserAgent").isBrowser("Safari < 14.1") || r("XPlatReactUserAgent").isBrowser("Firefox < 69"),
        p = {
            oldBrowsers: {
                boxShadow: "x1gnnqk1 x59fq91",
                $$css: !0
            },
            root: {
                color: "x1heor9g",
                fontSize: "x1qlqyl8",
                fontWeight: "x1pd3egz",
                outline: "x1a2a7pz",
                $$css: !0
            },
            rootGated: {
                boxShadow: "x1gnnqk1 xpx8ijz xq7l91r",
                $$css: !0
            }
        },
        _ = {
            1: o("react-strict-dom").html.h1,
            2: o("react-strict-dom").html.h2,
            3: o("react-strict-dom").html.h3,
            4: o("react-strict-dom").html.h4,
            5: o("react-strict-dom").html.h5,
            6: o("react-strict-dom").html.h6
        };

    function f(e) {
        var t = e.children,
            n = e.id,
            a = e.isPrimaryHeading,
            i = a === void 0 ? !1 : a,
            l = e.ref,
            u = e.suppressHydrationWarning,
            f = e.testid,
            g = e.xstyle,
            h = c(r("BaseHeadingContext")),
            y = d(function() {
                if (i) return o("react-strict-dom").html.h1;
                var e = Math.max(Math.min(h, 6), 2);
                return _["" + e]
            }, [i, h]);
        if (y == null) throw r("FBLogger")("comet_ui").mustfixThrow("Failed to retrieve a heading tag, this should not be possible");
        var C = o("BaseTextContext").useBaseTextContext(),
            b = (C == null ? void 0 : C.nested) === !0,
            v = r("gkx")("8029") ? [p.rootGated, m && p.oldBrowsers] : [];
        return s.jsx(y, {
            "data-testid": void 0,
            dir: b ? void 0 : "auto",
            id: n,
            ref: l,
            style: [p.root].concat(v, [
                [g]
            ]),
            suppressHydrationWarning: u,
            children: t
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)