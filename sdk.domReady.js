__d("sdk.domReady", [], function(t, i, n, r, o, a) {
    var e;
    n = "readyState" in document ? /loaded|complete/.test(document.readyState) : !!document.body;

    function t() {
        if (e) {
            for (var t; t = e.shift();) t();
            e = null
        }
    }

    function i(t) {
        if (e) {
            e.push(t);
            return
        } else t()
    }
    n || (e = [], document.addEventListener ? (document.addEventListener("DOMContentLoaded", t, !1), window.addEventListener("load", t, !1)) : document.attachEvent && (document.attachEvent("onreadystatechange", t), window.attachEvent("onload", t))), a.default = i
}, 67)