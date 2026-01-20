__d("WebBloksDialogButton", ["WebBloksAbstractButton", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.getValues(),
            a = n.appearance,
            i = n.text,
            l = n.testing_id,
            u = t.getExpression("on_click"),
            d = o("WebBloksComponentContext").useWebBloksContext(),
            m = d.objectSet,
            p = d.executeCatch,
            _ = d.bloksContext,
            f = d.ownerContext,
            g = function(n) {
                n.preventDefault(), n.stopPropagation(), m.navigationManager.pop(), u != null && (f ? f.executeCatch(u.getValue(), [t, _]) : p(t, u, [t, _]))
            },
            h;
        switch (a) {
            case "destructive":
                h = c.destructive;
                break;
            case "cancel":
                h = c.cancel;
                break;
            case "default":
            default:
                h = c.default;
                break
        }
        return s.jsx(r("WebBloksAbstractButton"), {
            className: o("WebBloksStyle").classNames(c.button, h),
            accessibility_label: i,
            onClick: g,
            title: i,
            "data-testid": void 0
        })
    }
    u.displayName = u.name + " [from " + i.id + "]";
    var c = o("WebBloksStyle").createStyles({
        button: function(t) {
            var e;
            return e = {}, e["div" + t] = {
                display: "block",
                borderTop: "1px solid #CED0D4",
                cursor: "pointer",
                fontSize: 16,
                lineHeight: 24 / 16,
                padding: "12px 10px",
                pointerEvents: "auto !important",
                marginLeft: "0px !important"
            }, e
        },
        cancel: {
            color: "#1C1E21"
        },
        destructive: {
            color: "hsl(350, 87%, 55%)"
        },
        default: {
            color: "#0064E0"
        }
    });
    l.default = u
}), 98)