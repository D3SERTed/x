__d("stylex-runtime", ["styleq"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = function(t) {
            return new Error("Unexpected 'stylex." + t + "' call at runtime. Styles must be compiled by '@stylexjs/babel-plugin'.")
        },
        u = function(t) {
            return s("types." + t)
        },
        c = function(t) {
            throw s("create")
        },
        d = function(t, n) {
            throw s("createTheme")
        },
        m = function(t) {
            throw s("defineConsts")
        },
        p = function(t) {
            throw s("defineVars")
        },
        _ = function() {
            throw s("defineMarker")
        },
        f = function() {
            throw s("firstThatWorks")
        },
        g = function(t) {
            throw s("keyframes")
        },
        h = function(t) {
            throw s("positionTry")
        };

    function y() {
        for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
        var a = (e || (e = o("styleq"))).styleq(n),
            i = a[0],
            l = a[1],
            s = a[2],
            u = {};
        return i != null && i !== "" && (u.className = i), l != null && Object.keys(l).length > 0 && (u.style = l), s != null && s !== "" && (u["data-style-src"] = s), u
    }
    var C = function(t) {
            throw s("viewTransitionClass")
        },
        b = function() {
            throw s("defaultMarker")
        },
        v = {
            ancestor: function(t) {
                throw s("when.ancestor")
            },
            descendant: function(t) {
                throw s("when.descendant")
            },
            siblingBefore: function(t) {
                throw s("when.siblingBefore")
            },
            siblingAfter: function(t) {
                throw s("when.siblingAfter")
            },
            anySibling: function(t) {
                throw s("when.anySibling")
            }
        },
        S = {
            angle: function(t) {
                throw u("angle")
            },
            color: function(t) {
                throw u("color")
            },
            url: function(t) {
                throw u("url")
            },
            image: function(t) {
                throw u("image")
            },
            integer: function(t) {
                throw u("integer")
            },
            lengthPercentage: function(t) {
                throw u("lengthPercentage")
            },
            length: function(t) {
                throw u("length")
            },
            percentage: function(t) {
                throw u("percentage")
            },
            number: function(t) {
                throw u("number")
            },
            resolution: function(t) {
                throw u("resolution")
            },
            time: function(t) {
                throw u("time")
            },
            transformFunction: function(t) {
                throw u("transformFunction")
            },
            transformList: function(t) {
                throw u("transformList")
            }
        };

    function R() {
        for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
        var a = (e || (e = o("styleq"))).styleq(n),
            i = a[0];
        return i
    }
    R.create = c, R.createTheme = d, R.defineConsts = m, R.defineMarker = _, R.defineVars = p, R.defaultMarker = b, R.firstThatWorks = f, R.keyframes = g, R.positionTry = h, R.props = y, R.types = S, R.when = v, R.viewTransitionClass = C;
    var L = R;
    l.create = c, l.createTheme = d, l.defineConsts = m, l.defineVars = p, l.defineMarker = _, l.firstThatWorks = f, l.keyframes = g, l.positionTry = h, l.props = y, l.viewTransitionClass = C, l.defaultMarker = b, l.when = v, l.types = S, l.legacyMerge = L
}), 98)