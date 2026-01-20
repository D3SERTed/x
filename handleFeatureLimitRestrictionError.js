__d("handleFeatureLimitRestrictionError", ["fbt", "CometErrorOverlay", "CometPlaceholder.react", "IGDSThemeProvider.react", "JSResourceForInteraction", "OutsideExceptionKeyCommandListener.react", "URI", "lazyLoadComponent", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = r("lazyLoadComponent")(r("JSResourceForInteraction")("IGSentryFeedbackDialog.react").__setRef("handleFeatureLimitRestrictionError"));

    function m(t, n, a) {
        o("CometErrorOverlay").injectComponent(function(o) {
            return c.jsx(r("OutsideExceptionKeyCommandListener.react"), {
                children: c.jsx(r("CometPlaceholder.react"), {
                    fallback: null,
                    name: i.id,
                    children: c.jsx(r("IGDSThemeProvider.react"), {
                        children: c.jsx(d, {
                            body: n,
                            mainActionText: s._( /*BTDS*/ "Learn more in Account Status"),
                            onConfirm: function() {
                                o()
                            },
                            onMainActionClick: function() {
                                (e || (e = r("URI"))).goURIOnWindow(a)
                            },
                            title: t
                        })
                    })
                })
            })
        })
    }
    l.default = m
}), 226)