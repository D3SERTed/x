__d("performanceNavigationStart", ["performance"], (function(t, n, r, o, a, i) {
    var e, l = typeof window != "undefined" ? window : self,
        s;
    if ((e || (e = n("performance"))).now)
        if ((e || (e = n("performance"))).timing && (e || (e = n("performance"))).timing.navigationStart) s = function() {
            return (e || (e = n("performance"))).timing.navigationStart
        };
        else {
            if (typeof l._cstart == "number") s = function() {
                return l._cstart
            };
            else {
                var u = Date.now();
                s = function() {
                    return u
                }
            }
            s.isPolyfilled = !0
        }
    else s = function() {
        return 0
    }, s.isPolyfilled = !0;
    a.exports = s
}), null)