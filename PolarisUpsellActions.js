__d("PolarisUpsellActions", ["PolarisLoggedOutUtils", "Promise", "fetchPolarisLoggedOutExperiment", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, a) {
        return a === void 0 && (a = !1),
            function(i) {
                return new(e || (e = n("Promise")))(function(e) {
                    if (o("PolarisLoggedOutUtils").isLoggedOutCTADismissed()) e();
                    else {
                        var n = [];
                        a && n.push({
                            name: "ig_acquisition_logged_out_upsells",
                            param: "pro_account_follow_cta"
                        }), r("promiseDone")(r("fetchPolarisLoggedOutExperiment").apply(void 0, [t].concat(n)).then(function() {
                            i({
                                type: "DISPLAY_LOGGED_OUT_CTA_HALF_SHEET"
                            }), e()
                        }).catch())
                    }
                })
            }
    }

    function u() {
        return o("PolarisLoggedOutUtils").setLoggedOutCTADismissed(), {
            type: "DISMISS_LOGGED_OUT_CTA_HALF_SHEET"
        }
    }
    l.displayLoggedOutHalfSheet = s, l.dismissLoggedOutHalfSheet = u
}), 98)