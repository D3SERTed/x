__d("sdk.ErrorHandler", ["ManagedError", "normalizeError", "sdk.Runtime", "wrapFunction"], function(e, t, n, r, o, a, i) {
    function e(e, t) {
        var r = "";

        function o(e) {
            var n = e._originalError;
            throw delete e._originalError, t(e), n
        }

        function a(t, a) {
            return function() {
                if (!e) return t.apply(this, arguments);
                try {
                    return r = a, t.apply(this, arguments)
                } catch (e) {
                    if (e instanceof n("ManagedError")) throw e;
                    var i = n("normalizeError")(e);
                    if (!i.script) {
                        var l = /.*\/([^?#]+)/.exec(n("sdk.Runtime").getSDKUrl());
                        i.script = l !== null ? l[1] : ""
                    }
                    i.entry = a;
                    var s = Array.prototype.slice.call(arguments).map(function(e) {
                        var t = Object.prototype.toString.call(e);
                        return /^\[object (String|Number|Boolean|Object|Date)\]$/.test(t) ? e : e.toString()
                    });
                    i.args = c("JSON", "stringify", !1, s).substring(0, 200), o(i)
                } finally {
                    r = ""
                }
            }
        }

        function i(e) {
            return e.__wrapper || (e.__wrapper = function() {
                try {
                    return e.apply(this, arguments)
                } catch (e) {
                    return window.setTimeout(function() {
                        throw e
                    }, 0), !1
                }
            }), e.__wrapper
        }

        function l(e) {
            try {
                return e && e.callee && e.callee.caller ? e.callee.caller.name : ""
            } catch (e) {
                return ""
            }
        }

        function s(e, t) {
            return function(o, a) {
                var i = t + ":" + (r || "[global]") + ":" + (o.name || "[anonymous]" + l(arguments));
                return e(n("wrapFunction")(o, "entry", i), a)
            }
        }
        return e && (setTimeout = s(setTimeout, "setTimeout"), setInterval = s(setInterval, "setInterval"), n("wrapFunction").setWrapper(a, "entry")), {
            guard: a,
            unguard: i
        }
    }
    i.create = e
}, 98)