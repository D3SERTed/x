__d("MAWSubscribeToLSTruncateMetadataThreads", ["I64", "Int64Hooks", "MAWMiActMappingTableAPI", "gkx", "promiseDone", "useAsyncReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = function(t, n) {
        return r("gkx")("9855") ? o("MAWMiActMappingTableAPI").subscribeToMappingDeletion(t, n) : function() {}
    };

    function u(t, n) {
        var a = r("useAsyncReStore")();
        o("Int64Hooks").useEffectInt64(function() {
            if (r("gkx")("9855")) {
                var i = a.then(function(r) {
                    return s(r, function(r, a) {
                        (e || (e = o("I64"))).equal(a, t) && n()
                    })
                });
                return function() {
                    r("promiseDone")(i, function(e) {
                        return e()
                    })
                }
            }
        }, [t, a, n])
    }
    l.subscribeToLSTruncateMetadataThreads = s, l.useLSTruncateMetadataThread = u
}), 98)