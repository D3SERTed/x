__d("PolarisInteractionTracingExtensions", ["InteractionTracing", "XControllerInteractionRecorder"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = r("XControllerInteractionRecorder").start();
        e.onComplete(function(e) {
            t.stop(e.traceId)
        })
    }

    function s(t) {
        e(t), r("InteractionTracing").onStartInteraction(e)
    }
    var u = {
        install: s
    };
    l.default = u
}), 98)