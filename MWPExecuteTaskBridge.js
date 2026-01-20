__d("MWPExecuteTaskBridge", ["FBLogger", "QuickPerformanceLogger", "cr:6551"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, o, a) {
        var i = o.event,
            l = o.taskID;
        if ((e || (e = r("QuickPerformanceLogger"))).markerPoint(i, "execute_task_through_bridge", {
                instanceKey: l
            }), n("cr:6551") == null || n("cr:6551")[a] == null) throw (e || (e = r("QuickPerformanceLogger"))).markerPoint(i, "handler_not_found", {
            instanceKey: l
        }), r("FBLogger")("messenger_web").mustfixThrow("[LS] No bridge task handler found for %s", a);
        return e.markerPoint(i, "bridge_api_call", {
            instanceKey: l
        }), n("cr:6551")[a](t, o)
    }
    l.executeTask = s
}), 98)