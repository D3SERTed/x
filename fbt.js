__d("fbt", ["invariant", "FbtEnv", "FbtHooks", "FbtQTOverrides", "FbtResultBase", "FbtTable", "FbtTableAccessor", "GenderConst", "IntlVariationResolver", "intlNumUtils", "substituteTokens"], (function(t, n, r, o, a, i, l) {
    var e;
    n("FbtEnv").setupOnce();
    var s = n("FbtQTOverrides").overrides,
        u = n("IntlVariationResolver").getGenderVariations,
        c = n("IntlVariationResolver").getNumberVariations,
        d = Object.prototype.hasOwnProperty,
        m = !1,
        p = n("FbtTable").ARG,
        _ = {
            number: 0,
            gender: 1
        },
        f = {
            object: 0,
            possessive: 1,
            reflexive: 2,
            subject: 3
        },
        g = {};

    function h(t, r, o) {
        if (((o == null ? void 0 : o.hk) != null && (o == null ? void 0 : o.hk) !== "" || (o == null ? void 0 : o.ehk) != null) && m) return {
            text: t,
            fbt: !0,
            hashKey: o.hk
        };
        var a = (e || (e = n("FbtHooks"))).getTranslatedInput({
                table: t,
                args: r,
                options: o
            }),
            i = a.args,
            c = a.table,
            d = {};
        if (c.__vcg != null) {
            i = i || [];
            var p = (e || (e = n("FbtHooks"))).getViewerContext(),
                _ = p.GENDER,
                f = u(_);
            i.unshift(n("FbtTableAccessor").getGenderResult(f, null, _))
        }
        var g = [];
        i && (typeof c != "string" && (c = n("FbtTable").access(c, i, 0, g)), d = y(i), c !== null || l(0, 479));
        var h, b;
        if (Array.isArray(c)) {
            h = c[0], b = c[1];
            var v = "1_" + b;
            s[v] != null && s[v] !== "" && (h = s[v], (e || (e = n("FbtHooks"))).onTranslationOverride(b));
            var S = {
                inputTable: t,
                tokens: g
            };
            (e || (e = n("FbtHooks"))).logImpression(b, S)
        } else if (typeof c == "string") h = c;
        else throw new Error("Table access did not result in string: " + (c === void 0 ? "undefined" : JSON.stringify(c)) + ", Type: " + typeof c);
        var R = this.cachedResults[h],
            L = C(d);
        if (R && !L) return R;
        var E = n("substituteTokens")(h, d, (e || (e = n("FbtHooks"))).getErrorListener == null ? void 0 : (e || (e = n("FbtHooks"))).getErrorListener({
                translation: h,
                hash: b
            })),
            k = this._wrapContent(E, h, b, o == null ? void 0 : o.eo);
        return L || (this.cachedResults[h] = k), k
    }

    function y(e) {
        var t = {};
        return e.forEach(function(e) {
            var n = e[p.SUBSTITUTION];
            if (n)
                for (var r in n) d.call(n, r) && (t[r] == null || l(0, 56656, r), t[r] = n[r])
        }), t
    }

    function C(e) {
        for (var t in e) return !0;
        return !1
    }

    function b(e, t) {
        return n("FbtTableAccessor").getEnumResult(e)
    }

    function v(e) {
        return n("FbtTableAccessor").getGenderResult(u(e), null, e)
    }

    function S(e, t, r) {
        var o, a = (o = {}, o[e] = t, o);
        if (r)
            if (r[0] === _.number) {
                var i = r.length > 1 ? r[1] : t;
                typeof i == "number" || l(0, 484);
                var s = c(i);
                return typeof t == "number" && (a[e] = n("intlNumUtils").formatNumberWithThousandDelimiters(t)), n("FbtTableAccessor").getNumberResult(s, a, i)
            } else if (r[0] === _.gender) {
            var d = r[1];
            return d != null || l(0, 485), n("FbtTableAccessor").getGenderResult(u(d), a, d)
        } else l(0, 486);
        else return n("FbtTableAccessor").getSubstitution(a)
    }

    function R(e, t, n) {
        return this._param(e, t, n)
    }

    function L(e, t, r) {
        var o = c(e),
            a = {};
        return t != null && t !== "" && (typeof r == "number" ? a[t] = n("intlNumUtils").formatNumberWithThousandDelimiters(r) : a[t] = r != null ? r : n("intlNumUtils").formatNumberWithThousandDelimiters(e)), n("FbtTableAccessor").getNumberResult(o, a, e)
    }

    function E(e, t, r) {
        t !== n("GenderConst").NOT_A_PERSON || !r || !r.human || l(0, 11835);
        var o = k(e, t);
        return n("FbtTableAccessor").getPronounResult(o)
    }

    function k(e, t) {
        switch (t) {
            case n("GenderConst").NOT_A_PERSON:
                return e === f.object || e === f.reflexive ? n("GenderConst").NOT_A_PERSON : n("GenderConst").UNKNOWN_PLURAL;
            case n("GenderConst").FEMALE_SINGULAR:
            case n("GenderConst").FEMALE_SINGULAR_GUESS:
                return n("GenderConst").FEMALE_SINGULAR;
            case n("GenderConst").MALE_SINGULAR:
            case n("GenderConst").MALE_SINGULAR_GUESS:
                return n("GenderConst").MALE_SINGULAR;
            case n("GenderConst").MIXED_UNKNOWN:
            case n("GenderConst").FEMALE_PLURAL:
            case n("GenderConst").MALE_PLURAL:
            case n("GenderConst").NEUTER_PLURAL:
            case n("GenderConst").UNKNOWN_PLURAL:
                return n("GenderConst").UNKNOWN_PLURAL;
            case n("GenderConst").NEUTER_SINGULAR:
            case n("GenderConst").UNKNOWN_SINGULAR:
                return e === f.reflexive ? n("GenderConst").NOT_A_PERSON : n("GenderConst").UNKNOWN_PLURAL
        }
        return n("GenderConst").NOT_A_PERSON
    }

    function I(e, t, r) {
        var o = u(r),
            a = {};
        return a[e] = t, n("FbtTableAccessor").getGenderResult(o, a, r)
    }

    function T(t, r, o, a) {
        var i = typeof t == "string" ? [t] : t,
            l = (e || (e = n("FbtHooks"))).getErrorListener({
                translation: r,
                hash: o
            }),
            s = e.getFbtResult({
                contents: i,
                errorListener: l,
                extraOptions: a,
                patternHash: o,
                patternString: r
            });
        return s
    }

    function D() {
        m = !0
    }

    function x() {
        m = !1
    }

    function $(e) {
        return e instanceof n("FbtResultBase")
    }
    var P = function() {};
    P._ = h, P._enum = b, P._implicitParam = R, P._name = I, P._param = S, P._plural = L, P._pronoun = E, P._subject = v, P._wrapContent = T, P.disableJsonExportMode = x, P.enableJsonExportMode = D, P.isFbtInstance = $, P.cachedResults = g, P._getCachedFbt = void 0;
    var N = P;
    a.exports = N
}), null)