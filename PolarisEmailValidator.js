__d("PolarisEmailValidator", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = /^(([^<>()\[\]\\.,;:\s@\"]+(\.[^<>()\[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    function l(t) {
        return e.test(t.toLowerCase())
    }
    i.default = l
}), 66)