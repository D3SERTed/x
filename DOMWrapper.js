__d("DOMWrapper", [], function(r, o, l, s, a, i) {
    "use strict";
    var t, n;

    function r(e) {
        t = e
    }

    function o() {
        return t || document.body
    }

    function l(e) {
        n = e
    }

    function s() {
        return n || e
    }
    i.setRoot = r, i.getRoot = o, i.setWindow = l, i.getWindow = s
}, 66)