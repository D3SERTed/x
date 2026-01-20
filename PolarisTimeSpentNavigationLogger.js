__d("PolarisTimeSpentNavigationLogger", ["IGWebSession", "InstagramWebTimeSpentNavigationFalcoEvent", "PolarisLogger", "PolarisPigeonLogger", "PolarisTimeSpentNavigation", "WebSession", "pageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        extraData: {},
        page: null
    };

    function s(e, t, n, a, i) {
        if (o("WebSession").extend(), o("IGWebSession").extend(), window === window.top) {
            var l = {
                client_time: i != null ? i : Date.now(),
                event: n,
                extra_data: a || {},
                time_spent_id: r("pageID")
            };
            if (e.page != null && (l.source_endpoint = e.page), t.page != null && (l.dest_endpoint = t.page), e.extraData)
                for (var s of Object.keys(e.extraData)) l.extra_data["source_" + s] = e.extraData[s];
            if (t.extraData)
                for (var u of Object.keys(t.extraData)) l.extra_data["dest_" + u] = t.extraData[u];
            m(l)
        }
    }

    function u() {
        s(o("PolarisTimeSpentNavigation").getSourcePageInfo() || e, o("PolarisTimeSpentNavigation").getPageInfo() || e, o("PolarisTimeSpentNavigation").PAGE_LOAD)
    }

    function c(e, t, n) {
        s(e, t, o("PolarisTimeSpentNavigation").TRANSITION, n), t.page == null && o("PolarisLogger").logAction("nullTimeSpentNavigation")
    }

    function d() {
        s(o("PolarisTimeSpentNavigation").getPageInfo() || e, e, o("PolarisTimeSpentNavigation").PAGE_UNLOAD)
    }

    function m(e) {
        var t = o("PolarisPigeonLogger").createEvent("instagram_web_time_spent_navigation", o("PolarisLogger").getExtra(e));
        r("InstagramWebTimeSpentNavigationFalcoEvent").logImmediately(function() {
            return babelHelpers.extends({}, t.extra, {
                sid_raw: o("WebSession").getId()
            })
        })
    }

    function p() {
        o("PolarisTimeSpentNavigation").subscribe(function(t) {
            var n = t.source,
                r = t.dest,
                o = t.extraData;
            n ? c(n, r || e, o) : u()
        }), window.addEventListener("beforeunload", d)
    }
    l.initTimeSpentNavigationLogger = p
}), 98)