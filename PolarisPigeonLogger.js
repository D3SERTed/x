__d("PolarisPigeonLogger", ["AnalyticsCoreData", "IGServerUrls", "InstagramODS", "PHPQuerySerializer", "PolarisConfig", "PolarisCookies", "PolarisDeviceOrMachineId", "PolarisInstajax", "PolarisInstajaxRequestHeader", "PolarisWWWClaim", "PolarisWebStorage", "Promise", "WebSession"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = "client_event",
        d = "pigeon_state",
        m = 18e4,
        p = 432e5,
        _ = null,
        f = null;

    function g() {
        return {
            lastEventTime: 0,
            sequenceID: 0,
            sessionID: ""
        }
    }

    function h() {
        return {
            lastDeviceInfoTime: 0
        }
    }

    function y() {
        var e = {
                local: h(),
                session: g()
            },
            t = r("PolarisWebStorage").getLocalStorage();
        if (t) try {
            var n = t.getItem(d);
            n != null && (e.local = JSON.parse(n))
        } catch (e) {}
        var o = r("PolarisWebStorage").getSessionStorage();
        if (o) try {
            var a = o.getItem(d);
            a != null && (e.session = JSON.parse(a))
        } catch (e) {}
        return e
    }

    function C() {
        _ || (_ = y());
        var e = Date.now();
        return e - m > _.session.lastEventTime && (_.session.sessionID = e.toString(16) + "-" + (~~(Math.random() * 16777215)).toString(16), _.session.sequenceID = 0), _
    }

    function b() {
        _ = null
    }

    function v() {
        if (_) {
            var e = r("PolarisWebStorage").getLocalStorage();
            if (e) try {
                e.setItem(d, JSON.stringify(_.local))
            } catch (e) {}
            var t = r("PolarisWebStorage").getSessionStorage();
            if (t) try {
                t.setItem(d, JSON.stringify(_.session))
            } catch (e) {}
        }
    }

    function S() {
        return {
            density: window.screen.devicePixelRatio || null,
            locale: window.navigator.language || null,
            platform: window.navigator.platform || null,
            screen_height: window.screen.availHeight,
            screen_width: window.screen.availWidth,
            user_agent: window.navigator.userAgent
        }
    }

    function R() {
        return {
            locale: window.navigator.language
        }
    }

    function L(e, t, n) {
        var r = C();
        r.session.lastEventTime = Date.now();
        var o = babelHelpers.extends({
            extra: t,
            name: e,
            time: r.session.lastEventTime
        }, n);
        return o.time /= 1e3, o
    }

    function E() {
        var e = C(),
            t = [];
        e.session.sequenceID === 0 && t.push(L("device_status", R()));
        var n = Date.now();
        return n - e.local.lastDeviceInfoTime > p && (t.push(L("device_id", S())), e.local.lastDeviceInfoTime = n), t
    }

    function k() {
        var e = o("PolarisWWWClaim").getWWWClaim();
        return e != null ? [e] : []
    }

    function I(e) {
        var t = C(),
            n = o("PolarisConfig").getIGAppID(),
            a = (u || (u = r("AnalyticsCoreData"))).app_id,
            i = a;
        return n === a ? r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.app_id.same." + n + ".client.server") : r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.app_id.diff." + n + "." + a), {
            access_token: o("PolarisConfig").getGraphTokenForApp(),
            message: JSON.stringify({
                app_id: i,
                app_uid: o("PolarisConfig").getViewerIdOrZero(),
                app_ver: o("PolarisConfig").getAppVersion(),
                claims: k(),
                data: e,
                device_id: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                log_type: c,
                seq: t.session.sequenceID++,
                session_id: o("WebSession").getId()
            })
        }
    }

    function T(e) {
        f = e
    }

    function D(t, a) {
        if (o("PolarisCookies").needsToConfirmCookies()) return (e || (e = n("Promise"))).resolve();
        var i = C(),
            l = [].concat(t, E());
        return o("PolarisInstajax").post_UNTYPED(o("IGServerUrls").PIGEON_LOGGER_ENDPOINT, I(l), {
            omitHeaders: [r("PolarisInstajaxRequestHeader").Ajax, r("PolarisInstajaxRequestHeader").AppId, r("PolarisInstajaxRequestHeader").DeviceId],
            omitLanguageParam: !0,
            timeout: a.timeout || 0
        }, a.referenceToXhr || function() {}).catch(function(t) {
            return i.session = g(), t instanceof o("PolarisInstajax").AjaxError && t.statusCode === 0 && f && f({
                event_count: l.length
            }), (e || (e = n("Promise"))).reject(t)
        })
    }

    function x(e) {
        if (o("PolarisCookies").needsToConfirmCookies()) return !0;
        var t = window.navigator.sendBeacon(o("IGServerUrls").PIGEON_LOGGER_ENDPOINT, new Blob([(s || (s = r("PHPQuerySerializer"))).serialize(I([].concat(e, E())))], {
            type: "application/x-www-form-urlencoded"
        }));
        return t || (C().session = g()), t
    }
    l.getState = C, l._clearState = b, l.store = v, l.createEvent = L, l.packageEvents = I, l.onRequestFailed = T, l.send = D, l.sendWithBeacon = x
}), 98)