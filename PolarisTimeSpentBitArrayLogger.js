__d("PolarisTimeSpentBitArrayLogger", ["CometThrottle", "IGWebSession", "InstagramWebTimeSpentBitArrayFalcoEvent", "PolarisBanzai", "PolarisBanzaiConstants", "PolarisLogger", "PolarisPigeonLogger", "PolarisTimeSpentBitArray", "WebSession"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "";

    function s() {
        var t = Date.now();
        o("WebSession").extend(), o("IGWebSession").extend();
        var n = o("WebSession").getId();
        n !== e && (o("PolarisTimeSpentBitArray").ship(), e = n), o("PolarisTimeSpentBitArray").updateArray(t)
    }
    var u = r("CometThrottle")(function() {
        s()
    }, 500, {
        leading: !0,
        trailing: !1
    });

    function c(e) {
        e.log_time = Date.now(), p(e)
    }
    var d = [
        [document, "click"],
        [document, "scroll"],
        [document, "keydown"],
        [document, "mouseover"],
        [document, "mousemove"],
        [document, "mousewheel"],
        [document, "touchstart"],
        [window, "focus"],
        [window, "pageshow"]
    ];

    function m() {
        for (var e of d) {
            var t = e[0],
                n = e[1];
            n === "scroll" || n === "mousemove" || n === "mouseover" || n === "mousewheel" ? t.addEventListener(n, u, {
                passive: !0
            }) : t.addEventListener(n, s, {
                passive: !0
            })
        }
    }

    function p(t) {
        var n = o("PolarisPigeonLogger").createEvent("instagram_web_time_spent_bit_array", o("PolarisLogger").getExtra(t));
        r("InstagramWebTimeSpentBitArrayFalcoEvent").logImmediately(function() {
            return babelHelpers.extends({}, n.extra, {
                sid_raw: e
            })
        })
    }

    function _() {
        if (window === window.top) {
            r("PolarisBanzai").subscribe(o("PolarisBanzaiConstants").RESTORE, function() {
                o("PolarisTimeSpentBitArray").updateArray(Date.now()), o("PolarisTimeSpentBitArray").ship()
            });
            var t = Date.now();
            o("WebSession").extend(), o("IGWebSession").extend(), e = o("WebSession").getId(), o("PolarisTimeSpentBitArray").initTimeSpentBitArray(c, t), m()
        }
    }

    function f(e) {
        o("PolarisTimeSpentBitArray").updateArray(e)
    }
    l.initTimeSpentBitArrayLogger = _, l.updateTimeSpentArray = f
}), 98)