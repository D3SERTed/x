__d("WebBloksIGActionSheet", ["IGCoreDialog.react", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.getSubNodes("items"),
            r = o("WebBloksComponentContext").useWebBloksContext();

        function a() {
            r.objectSet.navigationManager.pop()
        }
        return s.jsx("div", babelHelpers.extends({
            "data-bloks-name": t.styleId
        }, o("WebBloksStyle").getStyleProps({
            display: "content"
        }), {
            children: s.jsx(o("IGCoreDialog.react").IGCoreDialog, {
                onModalClose: a,
                useLegacy: !0,
                children: n.map(function(e) {
                    return r.renderNode(e)
                })
            })
        }))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)