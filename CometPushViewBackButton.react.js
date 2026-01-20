__d("CometPushViewBackButton.react", ["fbt", "FDSArrowLeftFilled20Icon", "FDSArrowRightFilled20Icon", "FDSCircleButton.react", "Locale", "react", "useCometRouterDispatcher"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = o("Locale").isRTL();

    function d(e) {
        var t = e.setIsButtonFocused,
            n = r("useCometRouterDispatcher")(),
            o = function() {
                n && n.goBack()
            };
        return u.jsx(r("FDSCircleButton.react"), {
            "aria-label": s._( /*BTDS*/ "Back to previous page"),
            color_DEPRECATED: "primary",
            icon: r(c ? "FDSArrowRightFilled20Icon" : "FDSArrowLeftFilled20Icon"),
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
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)