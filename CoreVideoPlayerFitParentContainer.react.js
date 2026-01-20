__d("CoreVideoPlayerFitParentContainer.react", ["DOMContainer.react", "cr:964538", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.ref,
            n = e.children,
            r = e.debugRole,
            o = e.testid;
        return s.jsx("div", babelHelpers.extends({}, null, {
            className: "x1lliihq x5yr21d x1n2onr6 xh8yej3 x1ja2u2z",
            "data-testid": void 0,
            ref: t,
            children: n
        }))
    }
    u.displayName = u.name + " [from " + i.id + "]";

    function c(e) {
        var t = e.ref,
            n = e.debugRole,
            o = e.domElement;
        return s.jsx(r("DOMContainer.react"), babelHelpers.extends({}, null, {
            className: "x1lliihq x5yr21d x1n2onr6 xh8yej3 x1ja2u2z",
            display: "block",
            ref: t,
            children: o
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        var t = e.debugRole,
            n = document.createElement("div");
        return n.className = "x1lliihq x5yr21d x1n2onr6 xh8yej3 x1ja2u2z", n
    }
    l.CoreVideoPlayerFitParentContainer = u, l.CoreVideoPlayerFitParentDOMContainer = c, l.createFitParentContainerDiv = d
}), 98)