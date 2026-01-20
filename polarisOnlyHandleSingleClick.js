__d("polarisOnlyHandleSingleClick", ["PolarisEventLoop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 300;

    function s(t, n) {
        var o;

        function a() {
            for (var a = arguments.length, i = new Array(a), l = 0; l < a; l++) i[l] = arguments[l];
            o != null ? (r("PolarisEventLoop").clearTimeout(o), o = null) : o = r("PolarisEventLoop").setTimeout(function() {
                t.apply(n, i), o = null
            }, e)
        }
        return a.cancel = function() {
            o != null && (r("PolarisEventLoop").clearTimeout(o), o = null)
        }, a
    }
    l.MULTI_CLICK_DELAY = e, l.onlyHandleSingleClick = s
}), 98)