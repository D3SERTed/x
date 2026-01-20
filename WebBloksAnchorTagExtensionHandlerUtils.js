__d("WebBloksAnchorTagExtensionHandlerUtils", ["WebBloksUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.getValues(),
            n = o("WebBloksUtils").findExtension(t.extensions, "bk.components.AnchorTagExtension");
        if (!n) return null;
        var r = n.getValues(),
            a = r.href;
        return {
            href: a,
            tabIndex: 0
        }
    }
    l.useWebBloksAnchorTagExtensionProps = e
}), 98)