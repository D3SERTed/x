__d("useCometPopoverInteractionTracing", ["CometCurrentInitialLoadVC", "CometInteractionTracingQPLConfigContext", "DeviceAnnotationsForInteractionTracingUtils", "LSDynamicDependenciesEventEmitter", "react", "useCometInteractionTracing"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e, t, n, a) {
        var i = o("CometInteractionTracingQPLConfigContext").usePopoverTraceQPLEvent(),
            l = r("useCometInteractionTracing")(i, "fluid", "INTERACTION", e, babelHelpers.extends({
                interaction_type: "popover",
                load_type: t
            }, n != null ? {
                preload_trigger: n
            } : null));
        return s(function(e) {
            l(function(t) {
                var n = [],
                    r = o("LSDynamicDependenciesEventEmitter").subscribeToLoadModuleEvent(function(e) {
                        n.push(e), t.addAnnotationStringArray("dynamicDepsLoaded", n)
                    });
                a == null || a(t), t.onComplete(function(e) {
                    var n = o("CometCurrentInitialLoadVC").getInitialLoadVC();
                    n != null && t.addAnnotationInt("sinceInitialLoadVC", Math.round(e.start - n)), r.remove(), o("DeviceAnnotationsForInteractionTracingUtils").addDeviceAnnotationsForInteractionTracing(t)
                }), e(t)
            })
        }, [l, a])
    }
    l.default = u
}), 98)