__d("XIGCometPushViewCloseButton.react", ["fbt", "FDSCircleButton.react", "FDSCrossFilled20Icon", "react", "useCometRouterDispatcher"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.navigationType,
            n = r("useCometRouterDispatcher")(),
            o = function() {
                n && n.popPushView()
            };
        return t === "BACK" ? null : u.jsx("div", {
            className: "x1vqgdyp xzwoauc x1hc1fzr xixxii4 xfr5jun x100vrsf x1n327nk",
            children: u.jsx(r("FDSCircleButton.react"), {
                "aria-label": s._( /*BTDS*/ "Close to go back"),
                color_DEPRECATED: "white",
                icon: r("FDSCrossFilled20Icon"),
                onPress: o,
                size: 40
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)