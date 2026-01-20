__d("Assert", ["AssertionError", "sprintf"], function(s, t, n, r, o, a, i) {
    function e(e, t) {
        if (typeof e != "boolean" || e === !1) throw new(n("AssertionError"))(t);
        return e
    }

    function l(t, r, o) {
        var a;
        if (r === void 0) a = "undefined";
        else if (r === null) a = "null";
        else {
            var i = Object.prototype.toString.call(r);
            i = /\s(\w*)/.exec(i), a = i == null ? typeof i : i[1].toLowerCase()
        }
        return e(t.indexOf(a) !== -1, (i = o) != null ? i : n("sprintf")("Expression is of type %s, not %s", a, t)), r
    }

    function s(t, n, r) {
        return e(n instanceof t, (t = r) != null ? t : "Expression not instance of type"), n
    }

    function u(e, t) {
        d["is" + e] = t, d["maybe" + e] = function(e, n) {
            return e == null ? e : t(e, n)
        }
    }
    t = function(t, n) {
        return t
    };
    var d = {
        isInstanceOf: s,
        isTrue: e,
        isTruthy: function(n, r) {
            return e(!!n, r)
        },
        isBoolean: t,
        isFunction: t,
        isNumber: t,
        isObject: t,
        isString: t,
        isUndefined: t,
        maybeObject: t,
        maybeNumber: t,
        maybeFunction: t
    };
    ["Boolean", "Function", "Number", "Object", "String", "Undefined"].forEach(function(e) {
        u(e, c(l, "bind", !0, null, e.toLowerCase()))
    }), r = d, i.default = r
}, 98)