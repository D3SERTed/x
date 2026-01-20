__d("PolarisViewpointUtils", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = .025,
        l = 1;

    function s(e) {
        if (e.parentElement == null) return !0;
        var t = getComputedStyle(e);
        return t == null ? !1 : t.display === "none" || t.opacity === "0" || t.visibility === "hidden"
    }

    function u(e) {
        for (var t = [], n = e.parentElement; n && n !== document.body; n = (r = n) == null ? void 0 : r.parentElement) {
            var r;
            if (n instanceof HTMLElement) {
                var o = n.nodeType === l ? getComputedStyle(n) : null;
                o == null || o.display === "none" || o.overflow !== "visible" && o.overflow !== "" && t.push(n)
            }
        }
        return t
    }
    i.EPSILON = e, i.isElementHidden = s, i.getOverflowRoots = u
}), 66)