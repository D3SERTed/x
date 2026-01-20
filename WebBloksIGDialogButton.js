__d("WebBloksIGDialogButton", ["IGCoreDialog.react", "InstagramWebBloksDialogContext.react", "PolarisIGCoreText", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.node,
            n = t.getExpression("on_click"),
            a = t.get("text"),
            i = t.get("should_dismiss_on_click"),
            l = t.get("style"),
            c = o("WebBloksComponentContext").useWebBloksContext(),
            d = c.bloksContext,
            m = c.executeCatch,
            p = c.objectSet,
            _ = c.ownerContext,
            f = u(r("InstagramWebBloksDialogContext.react"));

        function g() {
            f == null || f.onClose == null || f.onClose(), p.navigationManager.pop()
        }

        function h(e) {
            switch (e) {
                case "red":
                case "red_bold":
                    return "ig-error-or-destructive";
                case "blue":
                case "blue_bold":
                    return "ig-primary-button";
                case "default":
                default:
                    return "ig-primary-text"
            }
        }
        return s.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            onClick: function() {
                n != null && (_ ? _.executeCatch(n.getValue(), [d]) : m(t, n, [d])), i && g()
            },
            children: s.jsx(r("PolarisIGCoreText"), {
                color: h(l),
                size: "label",
                weight: l === "default" ? "normal" : "semibold",
                children: a
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)