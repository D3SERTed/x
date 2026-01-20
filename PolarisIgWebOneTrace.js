__d("PolarisIgWebOneTrace", ["PolarisOneTraceQPLLogger", "gkx", "one-trace", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;

    function s(e) {
        switch (e.traceType) {
            case "IMAGE":
                return r("qpl")._(602157403, "21");
            case "SCROLL":
                return r("gkx")("6676") ? r("qpl")._(602148241, "1597") : null;
            case "INP":
                return r("qpl")._(602153811, "6287");
            case "LONGTASK":
                return null;
            case "RESPONSIVENESS":
                return r("qpl")._(602150380, "6915");
            case "TYPING":
                return r("qpl")._(602161050, "8327")
        }
        return null
    }

    function u() {
        if (!e) {
            var t;
            e = !0, r("one-trace").setup({
                Image: {
                    enableTracking: !1
                },
                INP: {
                    enableTracking: (t = r("gkx"))("6626"),
                    logReactStack: !1,
                    logReactStackHash: !1
                },
                LoAF: {
                    enableTracking: !1
                },
                Longtask: {
                    enableTracking: t("6626")
                },
                Responsiveness: {
                    enableTracking: t("6626")
                },
                Scroll: {
                    enableTracking: t("32993")
                },
                Typing: {
                    enableTracking: t("32994")
                }
            }), r("one-trace").subscribe("trace-start", function(e) {
                o("PolarisOneTraceQPLLogger").initQPL(s(e), e)
            }), r("one-trace").subscribe("trace-end", function(e) {
                o("PolarisOneTraceQPLLogger").logQPL(s(e), e)
            })
        }
    }
    l.init = u
}), 98)