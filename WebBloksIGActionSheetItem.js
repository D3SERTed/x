__d("WebBloksIGActionSheetItem", ["IGCoreDialog.react", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.getExpression("on_press"),
            r = t.get("style"),
            a = t.get("title"),
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = i.executeCatch;
        return s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            justifyContent: "center"
        }), {
            "data-bloks-name": t.styleId,
            children: s.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: r === "destructive" ? "ig-error-or-destructive" : "ig-secondary-button",
                onClick: function() {
                    return n != null && l(t, n, [])
                },
                children: a
            })
        }))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)