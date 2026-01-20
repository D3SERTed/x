__d("LSPlatformLogTooManyPendingTasksForS337085.react", ["FBLogger", "MWPBumpEntityKey", "ReQL", "clearTimeout", "gkx", "justknobx", "promiseDone", "react", "setTimeout", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useEffect,
        d = u.useRef,
        m = r("justknobx")._("1134"),
        p = r("justknobx")._("1135"),
        _ = r("gkx")("24156");

    function f() {
        var t = (e || (e = r("useReStore")))(),
            n = d(null),
            a = d(!1);
        return c(function() {
            var e = t.tables.pending_tasks.subscribe(function() {
                r("promiseDone")(o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(t.tables.pending_tasks).take(m)), function(e) {
                    var t = e.length;
                    if (t === m) {
                        if (n.current != null) return;
                        n.current = r("setTimeout")(function() {
                            o("MWPBumpEntityKey").bumpEntityKeyWithAppId("lsplatform_tasks", "tasks_table_above_threshold"), a.current = !0, _ && r("FBLogger")("lsplatform_tasks", "tasks_table_above_threshold").warn("pending tasks table is above threshold. It has %s tasks after %s ms", t, p)
                        }, p)
                    } else r("clearTimeout")(n.current), a.current && _ && r("FBLogger")("lsplatform_tasks", "tasks_table_cleared").warn("pending tasks table is now cleared"), a.current = !1
                })
            });
            return function() {
                e()
            }
        }, [t]), null
    }
    l.default = f
}), 98)