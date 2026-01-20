__d("WebBloksIGDialog", ["IGCoreDialog.react", "InstagramWebBloksDialogContext.react", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.node,
            n = t.getSubNode("header_data"),
            a = t.getSubNode("primary_button"),
            i = t.getSubNode("auxillary_button"),
            l = t.getSubNode("negative_button"),
            c = t.get("message"),
            d = t.get("title"),
            m = o("WebBloksComponentContext").useWebBloksContext(),
            p = u(r("InstagramWebBloksDialogContext.react"));

        function _() {
            p == null || p.onClose == null || p.onClose(), m.objectSet.navigationManager.pop()
        }
        var f = m.renderNode(n),
            g = m.renderNode(a),
            h = m.renderNode(i),
            y = m.renderNode(l);
        return s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            display: "content"
        }), {
            "data-bloks-name": t.styleId,
            children: s.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
                body: c,
                disableMediaMargin: !0,
                media: f,
                onModalClose: _,
                title: d,
                children: [g, h, y]
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)