__d("Type", ["Assert"], function(e, t, n, r, o, a) {
    function i() {
        var e = this.__mixins;
        if (e)
            for (var t = 0; t < e.length; t++) e[t].apply(this, arguments)
    }

    function l(e, t) {
        if (t instanceof e) return !0;
        if (t instanceof i) {
            for (var n = 0; n < t.__mixins.length; n++)
                if (t.__mixins[n] == e) return !0
        }
        return !1
    }

    function s(e, t) {
        var n = e.prototype;
        for (Array.isArray(t) || (t = [t]), e = 0; e < t.length; e++) {
            var r = t[e];
            typeof r == "function" && (n.__mixins.push(r), r = r.prototype), Object.keys(r).forEach(function(e) {
                n[e] = r[e]
            })
        }
    }

    function u(e, n, r) {
        var o = n && Object.prototype.hasOwnProperty.call(n, "constructor") ? n.constructor : function() {
            this.parent.apply(this, arguments)
        };
        if (t("Assert").isFunction(o), e && !(e.prototype instanceof i)) throw new Error("parent type does not inherit from Type");
        e = e || i;

        function a() {}
        return a.prototype = e.prototype, o.prototype = new a, n && c("Object", "assign", !1, o.prototype, n), o.prototype.constructor = o, o.parent = e, o.prototype.__mixins = e.prototype.__mixins ? Array.prototype.slice.call(e.prototype.__mixins) : [], r && s(o, r), o.prototype.parent = function() {
            this.parent = e.prototype.parent, e.apply(this, arguments)
        }, o.prototype.parentCall = function(t) {
            return e.prototype[t].apply(this, Array.prototype.slice.call(arguments, 1))
        }, o.extend = function(e, t) {
            return u(this, e, t)
        }, o
    }
    c("Object", "assign", !1, i.prototype, {
        instanceOf: function(t) {
            return l(t, this)
        }
    }), c("Object", "assign", !1, i, {
        extend: function(t, n) {
            return typeof t == "function" ? u.apply(null, arguments) : u(null, t, n)
        },
        instanceOf: l
    }), o.exports = i
}, null)