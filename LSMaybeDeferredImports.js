__d("LSMaybeDeferredImports", ["LSSynchronousPromise"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return u(e)
    }

    function s(e) {
        return u(e)
    }

    function u(e) {
        var t = null;
        return {
            load: function() {
                return t == null ? e.load().then(function(e) {
                    return t = e, t
                }) : o("LSSynchronousPromise").makeSynchronousPromise(t)
            }
        }
    }
    l.wrapReqDeferredMaybeSync = e, l.wrapJSResourceForInteractionMaybeSync = s
}), 98)