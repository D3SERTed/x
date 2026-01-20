__d("MAWBridgeLoggingUtils", ["MAWWorkerEvent", "ODS", "Random", "WAHashStringToNumber"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 3185,
        u = "armadillo_worker_runtime",
        c = "getWorkerHeartbeat",
        d = 10,
        m = new Array(d);

    function p(t, n, r) {
        (e || (e = o("ODS"))).bumpEntityKey(s, u, t + "_" + n + "_" + r)
    }

    function _(e) {
        return o("WAHashStringToNumber").hashStringToNumber(e + Math.round(o("Random").random() * 1e4) + 1e4)
    }

    function f(t, n, r, a) {
        p(n, r, "start"), r !== c && ((e || (e = o("ODS"))).bumpEntityKey(s, u, "route_start"), o("MAWWorkerEvent").logStart(t, r, a), m.length === d && m.shift(), m.push(n + "_" + r))
    }

    function g(t) {
        m.filter(Boolean).forEach(function(n) {
            (e || (e = o("ODS"))).bumpEntityKey(s, u, n + t)
        })
    }

    function h(t, n, r) {
        p(t, n, "success"), n !== c && ((e || (e = o("ODS"))).bumpEntityKey(s, u, "route_success"), o("MAWWorkerEvent").logSuccess(r))
    }

    function y(t, n, r, a) {
        p(t, n, "fail"), n !== c && ((e || (e = o("ODS"))).bumpEntityKey(s, u, "route_fail"), o("MAWWorkerEvent").logFailure(a, r))
    }

    function C(t, n, r, a) {
        p(t, n, "timeout"), n !== c && ((e || (e = o("ODS"))).bumpEntityKey(s, u, "route_timeout"), o("MAWWorkerEvent").logTimeoutFailure(r, "Route timeout", a))
    }

    function b() {
        g("_before_unresponsive"), m.fill(null)
    }
    l.CAT_ID = s, l.ENT = u, l.HEARTBEAT_ROUTE = c, l.RECENT_ROUTES_NUM = d, l.getBridgeEventInstanceKey = _, l.routeStart = f, l.logRecentRoutes = g, l.routeSuccess = h, l.routeFail = y, l.routeTimeoutFail = C, l.logRecentBridgeEvents = b
}), 98)