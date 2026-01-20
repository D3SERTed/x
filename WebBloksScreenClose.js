__d("WebBloksScreenClose", ["WebBloksBooleanUtils", "WebBloksErrors"], (function(t, n, r, o, a, i, l) {
    function e(e, t) {
        var n = t.getValues(),
            r = n.type,
            a = n.is_inclusive,
            i = n.screen_id;
        if (r == null) throw new(o("WebBloksErrors")).WebBloksError("WebBloksScreenCloseType must be provided to close a screen");
        e.objectSet.navigationManager.close(r, i != null ? i : void 0, a != null ? o("WebBloksBooleanUtils").isTrue(a) : void 0)
    }
    l.default = e
}), 98)