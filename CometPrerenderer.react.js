__d("CometPrerenderer.react", ["HiddenSubtreeContextProvider.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.prerenderingProps,
            o = n === void 0 ? {} : n,
            a = o.isVisible,
            i = a === void 0 ? !0 : a,
            l = o.shouldPrerender,
            u = l === void 0 ? !1 : l;
        return i || u ? s.jsx(r("HiddenSubtreeContextProvider.react"), {
            isHidden: !i && u,
            children: t({
                hidden: !i && u
            })
        }) : null
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)