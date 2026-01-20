__d("MetaConfig", ["invariant", "BanzaiLazyQueue", "ExecutionEnvironment", "MetaConfigMap"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = {},
        c = {
            _: function(n) {
                var t = r("MetaConfigMap").get(n);
                t != null || s(0, 57910, n);
                var a = t.value,
                    i = t.log_id;
                return i != null && u[n] !== !0 && ((e || (e = r("ExecutionEnvironment"))).isInBrowser && o("BanzaiLazyQueue").queuePost("metaconfig_exposure", {
                    identifier: n,
                    log_id: i
                }), u[n] = !0), a
            }
        },
        d = c;
    l.default = d
}), 98)