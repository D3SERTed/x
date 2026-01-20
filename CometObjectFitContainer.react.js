__d("CometObjectFitContainer.react", ["FBLogger", "cr:964538", "isStringNullOrEmpty", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            inner: {
                height: "x5yr21d",
                position: "x1n2onr6",
                width: "xh8yej3",
                $$css: !0
            },
            innerWithAspectRatio: {
                bottom: "x1ey2m1c",
                boxSizing: "x9f619",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "x13vifvy",
                $$css: !0
            },
            outer: {
                height: "x5yr21d",
                position: "x1n2onr6",
                width: "xh8yej3",
                $$css: !0
            },
            outerWithAspectRatio: {
                height: "xt7dq6l",
                $$css: !0
            }
        };

    function d(t) {
        var n = t.children,
            o = t.debugRole,
            a = t.innerInlineStyle,
            i = t.innerXStyle,
            l = t.outerInlineStyle,
            s = t.outerRef,
            d = t.outerXStyle,
            m = t.testid,
            p = r("isStringNullOrEmpty")(m) ? void 0 : m + "-outer",
            _ = r("isStringNullOrEmpty")(m) ? void 0 : m + "-inner";
        return u.jsx("div", babelHelpers.extends({}, {}, {
            className: (e || (e = r("stylex")))(c.outer, d),
            "data-testid": void 0,
            ref: s,
            style: l,
            children: u.jsx("div", babelHelpers.extends({}, {}, {
                className: e(c.inner, i),
                "data-testid": void 0,
                style: a,
                children: n
            }))
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e) {
        var t = e.children,
            n = e.contentAspectRatio,
            o = e.debugRole,
            a = e.objectFitMode,
            i = a === void 0 ? "CONTAINER_SIZE" : a,
            l = e.ref,
            s = e.testid,
            m = 16 / 9,
            p = n != null && isFinite(n) && n > 0 ? n : m;
        if (i === "CONTAINER_WIDTH_BASED_ASPECT_RATIO") {
            var _ = isFinite(p) && p > 0 ? 100 / p : 100,
                f = {
                    paddingBottom: _.toFixed(5) + "%"
                };
            return u.jsx(d, {
                children: t,
                debugRole: o,
                innerXStyle: c.innerWithAspectRatio,
                outerInlineStyle: f,
                outerRef: l,
                outerXStyle: c.outerWithAspectRatio,
                testid: void 0
            })
        } else {
            if (i === "CONTAINER_SIZE") return u.jsx(d, {
                children: t,
                debugRole: o,
                outerRef: l,
                testid: void 0
            });
            throw r("FBLogger")("comet_ui").mustfixThrow("Unsupported objectFitMode %s", i)
        }
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)