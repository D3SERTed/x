__d("ReactContextMenuEvent.react", ["ReactEventHookPropagation", "ReactUseEvent.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e, t) {
        var n = t.disabled,
            a = t.onContextMenu,
            i = t.preventDefault,
            l = r("ReactUseEvent.react")("contextmenu");
        s(function() {
            var t = e.current;
            t !== null && l.setListener(t, function(e) {
                n !== !0 && (o("ReactEventHookPropagation").hasEventHookPropagationStopped(e, "useContextMenu") || (o("ReactEventHookPropagation").stopEventHookPropagation(e, "useContextMenu"), i !== !1 && !e.nativeEvent.defaultPrevented && e.preventDefault(), a && a(e)))
            })
        }, [n, e, l, i, a])
    }
    l.useContextMenu = u
}), 98)