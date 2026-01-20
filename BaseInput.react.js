__d("BaseInput.react", ["CometContainerPressableContext", "Locale", "react", "stylex", "testID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "xstyle", "onChange", "onClick", "onValueChange", "testid", "type"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useMemo,
        _ = {
            root: {
                WebkitTapHighlightColor: "x1i10hfl",
                boxSizing: "x9f619",
                touchAction: "xggy1nq",
                ":-webkit-autofill_-webkit-background-clip": "xtpw4lu",
                ":-webkit-autofill_-webkit-text-fill-color": "x1tutvks",
                ":-webkit-autofill_transition": "x1s3xk63",
                ":disabled_cursor": "x1s07b3s",
                $$css: !0
            },
            zIndex: {
                zIndex: "x1vjfegm",
                $$css: !0
            }
        },
        f = o("Locale").isRTL();

    function g(t) {
        var n = t.ref,
            o = t.xstyle,
            a = t.onChange,
            i = t.onClick,
            l = t.onValueChange,
            u = t.testid,
            d = t.type,
            g = d === void 0 ? "text" : d,
            h = babelHelpers.objectWithoutPropertiesLoose(t, e),
            y = p(function() {
                switch (g) {
                    case "switch":
                        return "checkbox";
                    default:
                        return g
                }
            }, [g]),
            C = y === "checkbox" || y === "radio",
            b = y === "textarea",
            v = m(r("CometContainerPressableContext")) != null,
            S = b ? "textarea" : "input";
        return c.jsx(S, babelHelpers.extends({}, (s || (s = r("stylex"))).props(_.root, o, v && _.zIndex), {
            dir: f ? "rtl" : "ltr"
        }, h, r("testID")(u), {
            onChange: function(t) {
                C || l == null || l(t.currentTarget.value, t), a == null || a(t)
            },
            onClick: function(t) {
                C && (l == null || l(t.currentTarget.checked, t)), i == null || i(t)
            },
            ref: n,
            type: b ? void 0 : y
        }))
    }
    g.displayName = g.name + " [from " + i.id + "]";
    var h = c.memo(g);
    l.default = h
}), 98)