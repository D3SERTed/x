__d("WebBloksCDSCloseScreen", [], (function(t, n, r, o, a, i) {
    function e(e, t, n) {
        var r;
        e.objectSet.navigationManager.close("close");
        var o = (r = t == null ? void 0 : t.getValues()) != null ? r : {},
            a = o.callback;
        a != null && e.executeCatch(a, [e.bloksContext])
    }
    i.default = e
}), 66)