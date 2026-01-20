__d("PolarisLogger", ["CurrentLocale", "IGWebSession", "IgWebPageViewFalcoEvent", "InstagramWebClientEventsFalcoEvent", "InstagramWebPushInfo", "PolarisBanzai", "PolarisConfig", "PolarisIsEmployee", "PolarisLoggerUtils", "PolarisMachineID", "PolarisPigeonLogger", "PolarisQPConstants", "QpActionFalcoEvent", "QpImpressionFalcoEvent", "filterObject", "isEmpty", "justknobx", "polarisDebugLogFalcoEvent", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["url"],
        s = ["url"],
        u = ["url"],
        c, d = [];
    o("PolarisPigeonLogger").onRequestFailed(function(e) {
        r("PolarisBanzai").post("pigeon_failed", e)
    });

    function m(t, n, r) {
        var a, i = S(n),
            l = i.url,
            s = babelHelpers.objectWithoutPropertiesLoose(i, e);
        y(o("PolarisPigeonLogger").createEvent("instagram_web_client_events", babelHelpers.extends({
            event_name: t,
            event_type: "action",
            mid: o("PolarisMachineID").getMID()
        }, s), {
            module: (a = s.source) != null ? a : null,
            obj_id: o("PolarisLoggerUtils").trimAndSanitizeUrl(l || window.location.href),
            obj_type: "url"
        }), r)
    }

    function p(e) {
        switch (e) {
            case o("PolarisQPConstants").OBJECT_IDS.primary:
                return "primary";
            case o("PolarisQPConstants").OBJECT_IDS.secondary:
                return "secondary";
            case o("PolarisQPConstants").OBJECT_IDS.dismiss:
                return "dismiss";
            default:
                return null
        }
    }

    function _(e, t) {
        if (r("justknobx")._("3076")) {
            var n = t == null ? void 0 : t.nux_id,
                a = t == null ? void 0 : t.promotion_id,
                i = t != null && t.instance_log_data ? JSON.stringify(t == null ? void 0 : t.instance_log_data) : null,
                l = t == null ? void 0 : t.encrypted_instance_log_data;
            if (n && a) {
                if (e === "view") r("QpImpressionFalcoEvent").logImmediately(function() {
                    return {
                        context_surface_id: n,
                        instance_log_data: l,
                        plain_instance_log_data: i,
                        promotion_id: a
                    }
                });
                else if (e === "click") {
                    var s = t == null ? void 0 : t.object_id,
                        u = p(s);
                    u != null && r("QpActionFalcoEvent").logImmediately(function() {
                        return {
                            action_type: u,
                            context_surface_id: n,
                            instance_log_data: l,
                            plain_instance_log_data: i,
                            promotion_id: a
                        }
                    })
                }
            }
        } else {
            var c = S(t),
                d = c.ig_userid;
            y(o("PolarisPigeonLogger").createEvent(e, babelHelpers.extends({
                pk: d
            }, t), {
                module: "quick_promotion"
            }), {
                signal: !0
            })
        }
    }

    function f(e, t) {
        var n = S(t),
            r = n.url,
            a = babelHelpers.objectWithoutPropertiesLoose(n, s);
        a.pk = "" + a.ig_userid, y(o("PolarisPigeonLogger").createEvent("instagram_web_client_events", babelHelpers.extends({
            event_name: e,
            event_type: "action",
            mid: o("PolarisMachineID").getMID()
        }, a), {
            module: a.containermodule,
            obj_id: o("PolarisLoggerUtils").trimAndSanitizeUrl(r || window.location.href),
            obj_type: "url"
        }))
    }

    function g(e, t) {
        var n = S(t),
            a = n.url,
            i = babelHelpers.objectWithoutPropertiesLoose(n, u);
        r("IgWebPageViewFalcoEvent").logCritical(function() {
            var t;
            return {
                module: e,
                nav_chain: i.nav_chain,
                referrer: i.referrer_url,
                url: (t = o("polarisReferrerFormatter").sanitizeReferrer(window.location.href)) != null ? t : a,
                web_analytics_session_id: o("IGWebSession").getId()
            }
        })
    }

    function h(e) {
        var t = {
            "1_frame_drop_bucket": e.smallFrameDrops,
            "4_frame_drop_bucket": e.largeFrameDrops,
            current_ts_ms: e.currentTimestampMillis,
            display_refresh_rate: e.displayRefreshRate,
            fps_guessed: !0,
            startup_ts_ms: e.startupTimestampMillis,
            startup_type: "",
            total_time_spent: e.scrollDurationMillis
        };
        y(o("PolarisPigeonLogger").createEvent("feed_scroll_perf", S(babelHelpers.extends({}, t)), {
            module: e.containerModule
        }))
    }

    function y(e, t) {
        var n = o("PolarisPigeonLogger").getState();
        if (e.name === "instagram_web_client_events") {
            r("InstagramWebClientEventsFalcoEvent").log(function() {
                return babelHelpers.extends({}, e.extra, {
                    locale: r("CurrentLocale").get(),
                    pigeon_reserved_keyword_module: e.module,
                    pigeon_reserved_keyword_obj_id: e.obj_id,
                    pigeon_reserved_keyword_obj_type: e.obj_type,
                    pigeon_session_id: n.session.sessionID
                })
            });
            return
        }
        r("PolarisBanzai").post("pigeon", e, t), r("polarisDebugLogFalcoEvent")(e.name, babelHelpers.extends({}, e.extra, {
            module: e.module
        }))
    }

    function C(e, t) {
        r("PolarisBanzai").flush(e, t)
    }

    function b(e) {
        d.push(e)
    }

    function v(e) {
        var t = r("filterObject")({
            app_id: o("PolarisConfig").getIGAppID(),
            frontend_env: r("InstagramWebPushInfo").frontend_env,
            pwa: o("PolarisConfig").isProgressiveWebApp()
        }, function(e) {
            return !(c || (c = r("isEmpty")))(e)
        });
        return babelHelpers.extends({}, d.reduce(function(e, t) {
            return babelHelpers.extends({}, e, t())
        }, {}), t, e)
    }

    function S(e) {
        var t = o("PolarisConfig").getViewerIdOrZero(),
            n = babelHelpers.extends({}, r("filterObject")({
                ig_userid: t,
                is_employee: r("PolarisIsEmployee")(),
                pk: t,
                rollout_hash: r("InstagramWebPushInfo").rollout_hash
            }, function(e) {
                return !(c || (c = r("isEmpty")))(e)
            }), v(e));
        return o("PolarisLoggerUtils").stripExtraData(n)
    }
    l.logAction = m, l.logQuickPromotionEvent = _, l.logGatingEvent_DEPRECATED = f, l.logPageView = g, l.logScrollPerfEvent = h, l.logPigeonEvent = y, l.flushLogs = C, l.addLoggerPlugin = b, l.getAnonymousExtra = v, l.getExtra = S
}), 98)