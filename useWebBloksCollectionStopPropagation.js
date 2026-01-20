__d("useWebBloksCollectionStopPropagation", ["react"], (function(t, n, r, o, a, i, l) {
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = s(function(t) {
            var n = e.current;
            if (n != null) {
                var r = n.scrollTop === 0,
                    o = n.scrollHeight - n.scrollTop === n.clientHeight;
                !r && !o && t.stopPropagation()
            }
        }, [e]);
        return {
            onTouchStart: t,
            onTouchMove: t,
            onTouchEnd: t
        }
    }
    l.default = u
}), 98)