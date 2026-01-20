__d("MessengerWebUXLoggerImpl", ["CurrentAppID", "I64", "LSIntEnum", "MWConsole", "MWThreadKey.react", "MessagingThreadType", "MessengerWebUxEventFalcoEvent", "ODS", "WebUXLoggingEntryPointContextProvider", "WebUXLoggingSurfaceContextProvider", "cr:6873", "gkx", "isMessengerPWA", "react", "useSinglePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = e || (e = o("react")),
        m = d.useCallback,
        p = d.useContext,
        _ = d.useInsertionEffect,
        f = d.useRef;

    function g() {
        var e = v();
        return m(function(t) {
            var n;
            e(typeof t == "string" ? {
                eventName: t,
                eventType: "interaction"
            } : babelHelpers.extends({}, t, {
                eventType: (n = t.eventType) != null ? n : "interaction"
            }))
        }, [e])
    }

    function h() {
        var e = g();
        return m(function(t, n) {
            return t != null && n != null ? function(r) {
                t(r), e(n)
            } : t
        }, [e])
    }

    function y() {
        var e = v();
        return m(function(t) {
            e(babelHelpers.extends({}, t, {
                eventType: "impression"
            }))
        }, [e])
    }

    function C(e, t) {
        var n = v();
        return r("useSinglePartialViewImpression")({
            onImpressionStart: function() {
                n(babelHelpers.extends({}, e, {
                    eventType: "impression"
                })), t == null || t()
            }
        })
    }

    function b(e) {
        var t, n = (s || (s = o("LSIntEnum"))).toNumber(e),
            a = (t = Object.entries(r("MessagingThreadType")).find(function(e) {
                var t = e[0],
                    r = e[1];
                return r === n
            })) != null ? t : ["unknown"],
            i = a[0];
        return i
    }

    function v() {
        var e = p(o("WebUXLoggingEntryPointContextProvider").WebUXEntryPointLoggingContext),
            t = f(e),
            a = p(o("WebUXLoggingSurfaceContextProvider").WebUXSurfaceLoggingContext),
            i = f(a),
            l = o("MWThreadKey.react").useMWThreadKeyMemoized(),
            d = f(l);
        return _(function() {
            t.current = e, d.current = l, i.current = a
        }, void 0), m(function(e) {
            var a = e.ctaType,
                l = e.entryPoint,
                m = e.eventName,
                p = e.eventType,
                _ = e.extraData,
                f = e.flowInstanceId,
                g = e.surface,
                h = e.threadKey,
                y = e.threadType,
                C = h != null ? h : d.current,
                v = l != null ? l : t.current,
                R = y ? b(y) : "unknown",
                L = {
                    cta_type: a,
                    entry_point: v,
                    event_type: p != null ? p : "interaction",
                    extra_data: r("gkx")("1709") && r("isMessengerPWA")() ? babelHelpers.extends({}, _, {
                        is_pwa: "1"
                    }) : _,
                    flow_instance_id: f,
                    surface: g != null ? g : i.current,
                    thread_fbid: C != null ? (u || (u = o("I64"))).to_string(C) : void 0,
                    thread_type: y != null ? (s || (s = o("LSIntEnum"))).unwrapIntEnum(y) : void 0
                };
            if (r("MessengerWebUxEventFalcoEvent").log(function() {
                    return babelHelpers.extends({
                        client_timestamp_ms: Date.now().toString(),
                        event_name: m
                    }, L)
                }), (c || (c = o("ODS"))).bumpEntityKey(S(), e.eventName + "_" + R, v), n("cr:6873") != null && p === "interaction") {
                var E = n("cr:6873").getInstance("user_experience");
                E.debug(JSON.stringify(L), m)
            }
        }, [])
    }

    function S() {
        var e = o("CurrentAppID").getAppID();
        switch (e) {
            case String(0x453bf7349370c):
            case String(936619743392459):
            case String(0x3ae327b82f808):
            case String(487152425211411):
                return 938;
            case String(0x7e36f3fcc43bc):
                return 3185;
            case String(772021112871879):
                return 3297;
            default:
                return 3185
        }
    }
    l.useInteractionLogger = g, l.useLogOnPressInteraction = h, l.useImpressionLogger = y, l.useImpressionLoggerRef = C
}), 98)