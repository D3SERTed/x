__d("WebBloksToast", ["WebBloksAbstractButton", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback,
        c = o("WebBloksStyle").createStyles({
            root: {
                backgroundColor: "#262626",
                flexDirection: "row",
                minHeight: "44px",
                padding: "0 16px!important",
                width: "100%"
            },
            messageContainer: {
                flexGrow: 1,
                flexShrink: 1,
                justifyContent: "center",
                minWidth: "200px"
            },
            message: {
                color: "#fff",
                fontSize: "14px",
                lineHeight: "18px",
                maxHeight: "72px",
                overflow: "hidden",
                padding: "12px 0!important"
            }
        });

    function d(e) {
        var t = e.actionText,
            n = e.className,
            a = e.onActionClick,
            i = e.text,
            l = u(function(e) {
                e.preventDefault(), a && a(e)
            }, [a]);
        return s.jsxs("div", {
            className: o("WebBloksStyle").classNames(n, c.root),
            children: [s.jsx("div", {
                className: c.messageContainer,
                children: s.jsx("p", {
                    className: c.message,
                    children: i
                })
            }), t != null && s.jsx(r("WebBloksAbstractButton"), {
                title: t,
                onClick: l
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)