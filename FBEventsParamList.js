__d("FBEventsParamList", [], function(e, t, n, r, o, a) {
    "use strict";
    var i = "deep",
        l = "shallow";
    e = (function() {
        function e() {
            this.list = []
        }
        var t = e.prototype;
        return t.append = function(e, t) {
            this.$1(encodeURIComponent(e), t, i)
        }, t.each = function(e) {
            for (var t = this.list, n = 0, r = t.length; n < r; n++) e(t[n][0], t[n][1])
        }, t.toQueryString = function() {
            var e = [];
            return this.each(function(t, n) {
                e.push(t + "=" + encodeURIComponent(n))
            }), e.join("&")
        }, t.$1 = function(e, t, n) {
            Object(t) !== t ? this.$2(e, t) : n === i ? this.$3(e, t) : this.$2(e, s(t))
        }, t.$2 = function(e, t) {
            t != null && this.list.push([e, t])
        }, t.$3 = function(e, t) {
            for (var n in t)
                if (Object.prototype.hasOwnProperty.call(t, n)) {
                    var r = e + "[" + encodeURIComponent(n) + "]";
                    this.$1(r, t[n], l)
                }
        }, e
    })();

    function s(e) {
        return typeof JSON == "undefined" || JSON === null || !c("JSON", "stringify", !1) ? Object.prototype.toString.call(e) : c("JSON", "stringify", !1, e)
    }
    a.default = e
}, 66)