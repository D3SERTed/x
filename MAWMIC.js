__d("MAWMIC", ["Promise", "cr:9378", "cr:9379"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (e = n("cr:9378")) != null ? e : n("cr:9379");

    function c(e, t) {
        u == null || u.fail(e, t)
    }

    function d(e, t) {
        u == null || u.cancel(e, t)
    }

    function m(e, t) {
        u == null || u.addPoint(e, t)
    }

    function p(e, t) {
        u == null || u.addBoolAnnotation(e, t)
    }

    function _(e, t) {
        u == null || u.addIntAnnotation(e, t)
    }

    function f(e, t) {
        u == null || u.addStringAnnotation(e, t)
    }

    function g(e, t) {
        u == null || u.addStringArrayAnnotation(e, t)
    }

    function h(e, t) {
        u == null || u.addIntArrayAnnotation(e, t)
    }

    function y() {
        return (u == null ? void 0 : u.duringMIC()) === !0
    }

    function C() {
        var e;
        return (e = u == null ? void 0 : u.endReasonMIC()) != null ? e : "end_reason_not_available"
    }

    function b() {
        u == null || u.onConnectToExistingWorker()
    }

    function v() {
        u == null || u.startMAWMICFlow()
    }

    function S() {
        var e;
        return (e = u == null ? void 0 : u.getState()) != null ? e : (s || (s = n("Promise"))).resolve(void 0)
    }
    l.fail = c, l.cancel = d, l.addPoint = m, l.addBoolAnnotation = p, l.addIntAnnotation = _, l.addStringAnnotation = f, l.addStringArrayAnnotation = g, l.addIntArrayAnnotation = h, l.duringMIC = y, l.endReasonMIC = C, l.onConnectToExistingWorker = b, l.startMAWMICFlow = v, l.getState = S
}), 98)