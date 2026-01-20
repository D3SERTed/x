__d("currentVCTraces", [], (function(t, n, r, o, a, i) {
    var e = null,
        l = null,
        s = new Map;

    function u() {
        return new Map(s)
    }

    function c(e, t) {
        s.set(e, t)
    }

    function d(e) {
        s.delete(e)
    }

    function m() {
        return e
    }

    function p(t) {
        e = t
    }

    function _() {
        return l
    }

    function f(e) {
        l = e
    }
    i.getCurrentVCTraces = u, i.addVCTrace = c, i.removeVCTrace = d, i.getCurrentNavigationVCTrace = m, i.setCurrentNavigationVCTrace = p, i.getLastNavigationVCReport = _, i.setLastNavigationVCReport = f
}), 66)