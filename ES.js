__d("ES", ["ES5FunctionPrototype", "ES5StringPrototype", "ES6Array", "ES6ArrayPrototype", "ES6Number", "ES6Object", "ES7ArrayPrototype", "ES7Object", "ES7StringPrototype", "json3"], function(l, s, n, r, o, a, i) {
    var e = {}.toString,
        t = {
            "JSON.stringify": n("json3").stringify,
            "JSON.parse": n("json3").parse
        };
    r = {
        "Function.prototype": n("ES5FunctionPrototype"),
        "String.prototype": n("ES5StringPrototype")
    }, o = {
        Object: n("ES6Object"),
        "Array.prototype": n("ES6ArrayPrototype"),
        Number: n("ES6Number"),
        Array: n("ES6Array")
    }, a = {
        Object: n("ES7Object"),
        "String.prototype": n("ES7StringPrototype"),
        "Array.prototype": n("ES7ArrayPrototype")
    };

    function l(e) {
        for (var n in e)
            if (Object.prototype.hasOwnProperty.call(e, n)) {
                var r = e[n],
                    o = n.split(".");
                if (o.length === 2) {
                    var a = o[0],
                        i = o[1];
                    if (!a || !i || !window[a] || !window[a][i]) {
                        var l = a ? window[a] : "-",
                            s = a && window[a] && i ? window[a][i] : "-";
                        throw new Error("Unexpected state (t11975770): " + (a + ", " + i + ", " + l + ", " + s + ", " + n))
                    }
                }
                a = o.length === 2 ? window[o[0]][o[1]] : window[n];
                for (i in r)
                    if (Object.prototype.hasOwnProperty.call(r, i)) {
                        if (typeof r[i] != "function") {
                            t[n + "." + i] = r[i];
                            continue
                        }
                        l = a[i], t[n + "." + i] = l && /\{\s+\[native code\]\s\}/.test(l) ? l : r[i]
                    }
            }
    }
    l(r), l(o), l(a);

    function s(n, r, o) {
        var a = o ? e.call(n).slice(8, -1) + ".prototype" : n,
            i;
        if (Array.isArray(n))
            if (typeof a == "string") i = t[a + "." + r];
            else throw new Error("Can't polyfill " + r + " directly on an Array.");
        else if (typeof a == "string") i = t[a + "." + r];
        else {
            if (typeof n == "string") throw new Error("Can't polyfill " + r + " directly on a string.");
            i = n[r]
        }
        if (typeof i == "function") {
            for (var l = arguments.length, s = new Array(l > 3 ? l - 3 : 0), u = 3; u < l; u++) s[u - 3] = arguments[u];
            return i.apply(n, s)
        } else if (i) return i;
        throw new Error("Polyfill " + a + " does not have implementation of " + r)
    }
    i.default = s
}, 98)