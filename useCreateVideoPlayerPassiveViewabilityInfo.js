__d("useCreateVideoPlayerPassiveViewabilityInfo", ["removeFromArray", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return r("useStable")(function() {
            var e = [],
                t = null;
            return {
                setVideoPlayerViewabilityInfo: function(r) {
                    t = r, e.forEach(function(e) {
                        return e()
                    })
                },
                videoPlayerPassiveViewabilityInfo: {
                    getCurrent: function() {
                        return t
                    },
                    subscribe: function(n) {
                        return e.push(n), {
                            remove: function() {
                                r("removeFromArray")(e, n)
                            }
                        }
                    }
                }
            }
        })
    }
    l.default = e
}), 98)