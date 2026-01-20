__d("CometPushViewCloseButton.react", ["fbt", "FDSCircleButton.react", "FDSCrossFilled20Icon", "react", "useCometRouterDispatcher"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.setIsButtonFocused,
            n = r("useCometRouterDispatcher")(),
            o = function() {
                n && n.popPushView()
            };
        return u.jsx(r("FDSCircleButton.react"), {
            "aria-label": s._( /*BTDS*/ "Close"),
            color_DEPRECATED: "primary",
            icon: r("FDSCrossFilled20Icon"),
            onFocusIn: function() {
                return t(!0)
            },
            onFocusOut: function() {
                return t(!1)
            },
            onPress: o,
            size: 40
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)