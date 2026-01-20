__d("BaseStyledCheckbox.react", ["BaseCheckbox.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback,
        c = {
            checkbox: {
                display: "x78zum5",
                $$css: !0
            }
        };

    function d(e) {
        var t = e["aria-label"],
            n = e["aria-labelledby"],
            o = e.checked,
            a = e.checkedIcon,
            i = e.children,
            l = e.disabled,
            d = l === void 0 ? !1 : l,
            m = e.id,
            p = e.name,
            _ = e.onChange,
            f = e.ref,
            g = e.suppressFocusRing,
            h = e.tabIndex,
            y = e.testid,
            C = e.uncheckedIcon,
            b = e.value,
            v = u(function(e, t) {
                _(b)
            }, [_, b]);
        return s.jsxs(r("BaseCheckbox.react"), {
            "aria-label": t,
            "aria-labelledby": n,
            checked: o,
            disabled: d,
            id: m,
            name: p,
            onValueChange: v,
            ref: f,
            suppressFocusRing: g,
            tabIndex: h,
            testid: void 0,
            xstyle: c.checkbox,
            children: [o ? a : C, i]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)