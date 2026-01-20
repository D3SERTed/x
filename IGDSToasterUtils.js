__d("IGDSToasterUtils", ["uniqueID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return "igds-toast-" + r("uniqueID")()
    }

    function s(e, t, n) {
        return [].concat(e, [{
            config: n,
            toast: t
        }])
    }

    function u(e, t) {
        return e.map(function(e) {
            return e.config.key === t ? {
                config: babelHelpers.extends({}, e.config, {
                    isVisible: !1
                }),
                toast: e.toast
            } : e
        })
    }

    function c(e) {
        return e.map(function(e) {
            return {
                config: babelHelpers.extends({}, e.config, {
                    isVisible: !1
                }),
                toast: e.toast
            }
        })
    }

    function d(e, t) {
        return e.filter(function(e) {
            return e.config.key !== t
        })
    }

    function m(e, t) {
        switch (t.type) {
            case "add":
                return s(e, t.toast, babelHelpers.extends({}, t.config, {
                    key: t.key,
                    onAfterHide: t.onAfterHide
                }));
            case "remove":
                return d(e, t.key);
            case "hide":
                return u(e, t.key);
            case "hideAll":
                return c(e)
        }
        return e
    }
    l.createItemKey = e, l.itemsReducer = m
}), 98)