__d("handlePolarisErrorSideEffect", ["errorCode", "fbt", "CometErrorOverlay", "CometPlaceholder.react", "IGDSThemeProvider.react", "JSResourceForInteraction", "OutsideExceptionKeyCommandListener.react", "PolarisSentryFeedbackDispatcher", "lazyLoadComponent", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = r("lazyLoadComponent")(r("JSResourceForInteraction")("IGSentryFeedbackDialog.react").__setRef("handlePolarisErrorSideEffect"));

    function m() {
        o("CometErrorOverlay").injectComponent(function(e) {
            return c.jsx(r("OutsideExceptionKeyCommandListener.react"), {
                children: c.jsx(r("CometPlaceholder.react"), {
                    fallback: null,
                    name: i.id,
                    children: c.jsx(r("IGDSThemeProvider.react"), {
                        children: c.jsx(d, {
                            body: u._( /*BTDS*/ "We restrict certain activity to protect our community."),
                            onConfirm: function() {
                                e()
                            },
                            title: u._( /*BTDS*/ "Try again later")
                        })
                    })
                })
            })
        })
    }

    function p(e) {
        var t = e.source;
        if (t != null) {
            if (t.code === 1404006 || t.code === 1404078) {
                m();
                return
            }
            if (t.errorMsg != null) {
                var n = JSON.parse(t.errorMsg);
                n.message === "feedback_required" && r("PolarisSentryFeedbackDispatcher").getInstance().dispatchSentryFeedbackResponse(n)
            }
        }
    }
    l.default = p
}), 226)