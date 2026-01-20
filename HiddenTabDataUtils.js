__d("HiddenTabDataUtils", ["vc-tracker", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        function n() {
            var n;
            return (n = r("vc-tracker") == null ? void 0 : r("vc-tracker").VisibilityState.getHiddenSpans(e, t)) != null ? n : []
        }

        function o() {
            var e = n();
            return e.length > 0 ? e[0] : null
        }

        function a() {
            var e = 0,
                t = n();
            return t.forEach(function(t) {
                e += t.end - t.start
            }), Math.round(e)
        }

        function i() {
            r("vulture")("198w11GoV7ak9p-z7t-spEXBX6A=");
            var e = a();
            return e > 0
        }

        function l() {
            var e, n = (e = r("vc-tracker") == null ? void 0 : r("vc-tracker").VisibilityState.getHiddenSpans(t - 1, t)) != null ? e : [];
            return n.length > 0
        }

        function s() {
            r("vulture")("v5KScUi75y2ed1XG5sg7xQhSLYE=");
            var e = o();
            return e != null ? Math.round(e.end - e.start) : 0
        }

        function u() {
            var e = o();
            return e != null ? Math.round(e.start) : null
        }

        function c() {
            var e = n();
            return e.length === 0 ? null : Math.round(e[e.length - 1].start)
        }
        return {
            firstTimeHidden: u,
            firstTimeHiddenDuration: s,
            isHidden: l,
            lastTimeHidden: c,
            totalHiddenTime: a,
            wasHidden: i
        }
    }
    l.getHiddenTabDataForTimeInterval = e
}), 98)