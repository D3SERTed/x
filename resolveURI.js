__d("resolveURI", [], function(e, t, n, r, o, a) {
    function e(e) {
        if (e == null || e === "") return window.location.href;
        var t = document.createElement("a");
        return t.href = e, t.href
    }
    a.default = e
}, 66)