__d("BaseTooltipTargetWrapper.react", ["FocusWithinHandler.react", "XPlatReactEnvironment", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef,
        m = u.useState,
        p = {
            inheritAll: {
                alignContent: "x4k7w5x",
                alignItems: "x1h91t0o",
                alignSelf: "x1h9r5lt",
                display: "x1jfb8zj",
                flexBasis: "xv2umb2",
                flexDirection: "x1beo9mf",
                flexGrow: "xaigb6o",
                flexShrink: "x12ejxvf",
                height: "x3igimt",
                justifyContent: "xarpa2k",
                maxHeight: "xedcshv",
                maxWidth: "x1lytzrv",
                minHeight: "x1t2pt76",
                minWidth: "x7ja8zs",
                width: "x1qrby5j",
                $$css: !0
            },
            wrapperInline: {
                display: "x3nfvp2",
                $$css: !0
            }
        };

    function _(e) {
        var t = e.children,
            n = e.forceInlineDisplay,
            a = e.onHide,
            i = e.onShow,
            l = e.persistAfterClick,
            u = e.ref,
            _ = e.tooltipIdentifier,
            f = e.xstyle,
            g = m(!1),
            h = g[0],
            y = g[1],
            C = m(!1),
            b = C[0],
            v = C[1],
            S = h && b,
            R = d(S);
        c(function() {
            R.current !== S && (S ? i() : a()), R.current = S;

            function e() {
                S || a()
            }
            return window.addEventListener("keydown", e),
                function() {
                    return window.removeEventListener("keydown", e)
                }
        }, [a, i, S]);
        var L = o("XPlatReactEnvironment").isWeb() ? o("react-strict-dom").html.span : o("react-strict-dom").html.div;
        return s.jsx(L, {
            "aria-describedby": _,
            "data-testid": void 0,
            onPointerEnter: i,
            onPointerLeave: a,
            onPointerUp: l !== !0 ? a : void 0,
            ref: u,
            style: [p.inheritAll, n === !0 && p.wrapperInline, f],
            children: s.jsx(r("FocusWithinHandler.react"), {
                onFocusChange: y,
                onFocusVisibleChange: v,
                children: t
            })
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)