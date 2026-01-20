__d("PolarisPerformanceLogger", ["IgWebImageLoadingFalcoEvent", "InstagramWebClientConnectionInfoFalcoEvent", "InstagramWebComponentPerfEventsFalcoEvent", "InstagramWebPushInfo", "InstagramWebResourceTimingEventsFalcoEvent", "InstagramWebResourceTransferSizeEventsFalcoEvent", "PolarisIgWebOneTrace", "PolarisLogger", "PolarisLoggerUtils", "PolarisPPRUtil", "PolarisPigeonLogger", "gkx", "performanceNow", "polarisDebounce", "polarisHashCode", "polarisResourceTimings", "requestIdleCallback"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["page_id"],
        s, u = 1e4,
        c = "",
        d = !0,
        m = !0;
    o("PolarisIgWebOneTrace").init();

    function p(e) {
        c = (e == null ? void 0 : e.currentPageId) || "", d = !!(e != null && e.firstPageLoad), m = !!(e != null && e.resourceMetricsLocked)
    }

    function _(e) {
        var t = e.component,
            n = e.eventType,
            a = e.pageId,
            i = e.route,
            l = e.timeTaken,
            s = a || "";
        r("InstagramWebComponentPerfEventsFalcoEvent").log(function() {
            return {
                component: t,
                event_name: n,
                frontend_env: r("InstagramWebPushInfo").frontend_env,
                module: s,
                objid: "url",
                objtype: o("PolarisLoggerUtils").trimAndSanitizeUrl(i || ""),
                time_taken: Math.round(l).toString()
            }
        })
    }

    function f(e, t, n) {
        o("PolarisLogger").logPigeonEvent(o("PolarisPigeonLogger").createEvent("instagram_web_graphql_timing_events", babelHelpers.extends({
            query_hash: e,
            query_time: t
        }, o("PolarisLogger").getExtra())), n)
    }

    function g(e) {
        var t = e.fromFullPageLoad,
            n = e.pageId,
            o = e.resourceCount,
            a = e.resourceType,
            i = e.transferSize;
        r("InstagramWebResourceTransferSizeEventsFalcoEvent").log(function() {
            return {
                frontend_env: r("InstagramWebPushInfo").frontend_env,
                full_page_load: t,
                module: n,
                resource_type: a,
                resources_count: o.toString(),
                transfer_size: i == null ? void 0 : i.toString()
            }
        })
    }

    function h(t) {
        var n = t.eventType,
            a = t.fromFullPageLoad,
            i = t.timings,
            l = i.page_id,
            s = babelHelpers.objectWithoutPropertiesLoose(i, e);
        r("InstagramWebResourceTimingEventsFalcoEvent").log(function() {
            var e, t, i, u;
            return babelHelpers.extends({}, s, {
                connect_start: s.connect_start.toString(),
                connect_time: s.connect_time.toString(),
                decoded_body_size: (e = s.decoded_body_size) == null ? void 0 : e.toString(),
                domain_lookup_start: s.domain_lookup_start.toString(),
                domain_lookup_time: s.domain_lookup_time.toString(),
                duration: s.duration.toString(),
                encoded_body_size: (t = s.encoded_body_size) == null ? void 0 : t.toString(),
                event_type: n != null ? n : "",
                fetch_start: s.fetch_start.toString(),
                frontend_env: r("InstagramWebPushInfo").frontend_env,
                full_page_load: a,
                module: l,
                obj_id: o("PolarisLoggerUtils").trimAndSanitizeUrl(window.location.href),
                obj_type: "url",
                redirect_start: s.redirect_start.toString(),
                redirect_time: s.redirect_time.toString(),
                request_start: s.request_start.toString(),
                response_start: s.response_start.toString(),
                response_time: s.response_time.toString(),
                secure_connection_start: (i = s.secure_connection_start) == null ? void 0 : i.toString(),
                start_time: s.start_time.toString(),
                transfer_size: (u = s.transfer_size) == null ? void 0 : u.toString()
            })
        })
    }

    function y() {
        if ("performance" in window) {
            r("requestIdleCallback")(function() {
                var e = C();
                e && b(e)
            });
            var e = r("polarisDebounce")(R, u);
            document.addEventListener("load", function(t) {
                var n = t.target;
                (n.tagName === "IMG" || n.tagName === "SCRIPT" || n.tagName === "LINK") && e()
            }, !0), "addEventListener" in window.performance && window.performance.addEventListener("resourcetimingbufferfull", function() {
                R()
            }), window.addEventListener("beforeunload", function() {
                m = !1, R(), k()
            })
        }
    }

    function C() {
        var e, t, n = (e = window) == null || (e = e.navigator) == null ? void 0 : e.connection;
        return !n || !n.effectiveType || !n.downlink || !n.rtt ? null : {
            connectionType: (t = n.type) != null ? t : "unknown",
            downlink: Math.round(n.downlink * 1e3),
            effectiveType: n.effectiveType,
            rtt: n.rtt
        }
    }

    function b(e) {
        var t = o("PolarisLogger").getExtra(),
            n = t.url;
        r("InstagramWebClientConnectionInfoFalcoEvent").log(function() {
            return {
                connection_type: e.connectionType,
                downlink: e.downlink.toString(),
                effective_type: e.effectiveType,
                objid: o("PolarisLoggerUtils").trimAndSanitizeUrl(n || window.location.href),
                objtype: "url",
                rtt: e.rtt.toString()
            }
        })
    }

    function v() {
        d || R(null), m = !0
    }

    function S(e) {
        m = !1, R(e), d = !1
    }

    function R(e) {
        m || r("gkx")("33000") || (c = e != null ? e : c, ["script", "img"].forEach(function(e) {
            var t = o("polarisResourceTimings").getResourceTimings({
                pageId: c,
                type: e
            }).reduce(function(t, n) {
                return e === "script" && r("gkx")("33001") && h({
                    eventType: "",
                    fromFullPageLoad: d,
                    timings: n
                }), (n.transfer_size > 0 || e === "script") && (t.resourceCount++, t.transferSize += n.transfer_size), t
            }, {
                fromFullPageLoad: d,
                pageId: c,
                resourceCount: 0,
                resourceType: e,
                transferSize: 0
            });
            t.resourceCount > 0 && g(t)
        }), o("polarisResourceTimings").bufferResourceTimings(c))
    }
    var L = new Set;

    function E(e) {
        var t, n = e.pageId;
        if (n) n === "feed" && (n = "feedPage");
        else return;
        var a = o("PolarisPPRUtil").getPPRKey(e.mediaId, n);
        if (!L.has(a) && (L.add(a), e.timeInViewport == null && (e.timeInViewport = (s || (s = r("performanceNow")))() - e.timeEnteredViewport), !(e.timeInViewport < o("PolarisPPRUtil").PPR_LOGGING_THRESHOLD))) {
            var i = (t = C()) != null ? t : {},
                l = o("PolarisLogger").getExtra();
            r("IgWebImageLoadingFalcoEvent").log(function() {
                var t, r;
                return {
                    connection_type: i.connectionType,
                    downlink: (t = i.downlink) == null ? void 0 : t.toString(),
                    effective_type: i.effectiveType,
                    frontend_env: l.frontend_env,
                    is_grid_view: e.isGridView,
                    load_time: Math.round(e.loadTime || 0).toString(),
                    media_id: e.mediaId,
                    module: n,
                    percent_rendered: e.loadTime != null ? "100" : "0",
                    rtt: (r = i.rtt) == null ? void 0 : r.toString()
                }
            })
        }
    }

    function k() {
        o("PolarisPPRUtil").flushMediaStillInViewport().forEach(function(e) {
            E(e)
        })
    }

    function I(e) {
        return r("polarisHashCode")(e)
    }
    l._resetState = p, l.logComponentPerformanceTiming = _, l.logGraphQLQueryTiming = f, l.logResourceTransferSize = g, l.logResourceTiming = h, l.initPerformanceLogger = y, l.logPageResourceMetricsStart = v, l.logPageResourceMetricsEnd = S, l.logPageResourceMetrics = R, l.logPercentagePhotoRendered = E, l.logAllPercentagePhotoRendered = k, l.getInstanceKeyFromId = I
}), 98)