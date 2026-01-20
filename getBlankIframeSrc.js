__d("getBlankIframeSrc", ["sdk.UA"], function(e, t, n, r, o, a, i) {
    function e() {
        return n("sdk.UA").ie() < 10 ? "javascript:false" : "about:blank"
    }
    i.default = e
}, 98)