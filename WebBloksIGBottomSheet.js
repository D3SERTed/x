__d("WebBloksIGBottomSheet", ["PolarisIGCoreSheetOrModal", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect;

    function m(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            r = t.getValues(),
            a = t.getExpression("on_dismiss"),
            i = c(function() {
                var e;
                o("WebBloksBooleanUtils").isTrue((e = n.objectSet.navigationManager.getCurrentModal()) == null || (e = e.options) == null ? void 0 : e.addToBackStack) ? n.objectSet.navigationManager.pop() : n.objectSet.navigationManager.popAllModals()
            }, [n]),
            l = c(function() {
                n.objectSet.navigationManager.popAllModals()
            }, [n]);
        d(function() {
            if (a != null) {
                var e;
                (e = n.objectSet.navigationManager.getCurrentModal()) == null || e.setDismissCallback(a)
            }
        }, [n, a]);
        var u = r.partial_height_percentage != null ? r.partial_height_percentage + "%" : "auto",
            m = [u];
        return o("WebBloksBooleanUtils").isTrue(r.is_full_screen_enabled) && m.push("100%"), s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            display: "content"
        }), {
            "data-bloks-name": t.styleId,
            children: s.jsx(o("PolarisIGCoreSheetOrModal").IGCoreSheetOrModal, {
                desktopMaxHeight: "100%",
                onBack: i,
                onClose: l,
                stops: m,
                title: r.title,
                children: r.content && n.renderNode(r.content)
            })
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)