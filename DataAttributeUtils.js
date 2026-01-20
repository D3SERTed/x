__d("DataAttributeUtils", ["cr:6669", "vulture"], (function(t, n, r, o, a, i) {
    var e = [];

    function l(e, t) {
        for (var n = e; n;) {
            if (t(n)) return n;
            n = n.parentNode
        }
        return null
    }

    function s(e, t) {
        var n = l(e, function(e) {
            return e instanceof Element && !!e.getAttribute(t)
        });
        return n instanceof Element ? n : null
    }
    var u = {
            LEGACY_CLICK_TRACKING_ATTRIBUTE: "data-ft",
            CLICK_TRACKING_DATASTORE_KEY: "data-ft",
            ENABLE_STORE_CLICK_TRACKING: "data-fte",
            IMPRESSION_TRACKING_CONFIG_ATTRIBUTE: "data-xt-vimp",
            IMPRESSION_TRACKING_CONFIG_DATASTORE_KEY: "data-xt-vimp",
            REMOVE_LEGACY_TRACKING: "data-ftr",
            getDataAttribute: function(t, n) {
                return c[n] ? c[n](t) : t.getAttribute(n)
            },
            setDataAttribute: function(t, r, o) {
                return n("vulture")("4Lu3FLmMjrQLLrcn2EWCQmlxy8I="), d[r] ? d[r](t, o) : t.setAttribute(r, o)
            },
            getDataFt: function(t) {
                if (t.getAttribute(u.ENABLE_STORE_CLICK_TRACKING)) {
                    var e = n("cr:6669").get(t, u.CLICK_TRACKING_DATASTORE_KEY);
                    return e || (e = u.moveClickTrackingToDataStore(t, t.getAttribute(u.REMOVE_LEGACY_TRACKING))), e
                }
                return t.getAttribute(u.LEGACY_CLICK_TRACKING_ATTRIBUTE)
            },
            setDataFt: function(t, r) {
                if (n("vulture")("udipsc6pHDBpYf1B82yT_X07kUQ="), t.getAttribute(u.ENABLE_STORE_CLICK_TRACKING)) {
                    n("cr:6669").set(t, u.CLICK_TRACKING_DATASTORE_KEY, r);
                    return
                }
                t.setAttribute(u.LEGACY_CLICK_TRACKING_ATTRIBUTE, r)
            },
            moveXTVimp: function(n) {
                u.moveAttributeToDataStore(n, u.IMPRESSION_TRACKING_CONFIG_ATTRIBUTE, u.IMPRESSION_TRACKING_CONFIG_DATASTORE_KEY), e.push(n.id)
            },
            getXTrackableElements: function() {
                for (var t = e.map(function(e) {
                        return document.getElementById(e)
                    }).filter(function(e) {
                        return !!e
                    }), n = document.querySelectorAll("[data-xt-vimp]"), r = 0; r < n.length; r++) t.push(n[r]);
                return t
            },
            getDataAttributeGeneric: function(t, r, o) {
                var e = n("cr:6669").get(t, o);
                return e !== void 0 ? e : t.getAttribute(r)
            },
            moveAttributeToDataStore: function(t, r, o) {
                var e = t.getAttribute(r);
                e && (n("cr:6669").set(t, o, e), t.removeAttribute(r))
            },
            moveClickTrackingToDataStore: function(t, r) {
                var e = t.getAttribute(u.LEGACY_CLICK_TRACKING_ATTRIBUTE);
                return e && (n("cr:6669").set(t, u.CLICK_TRACKING_DATASTORE_KEY, e), r && t.removeAttribute(u.LEGACY_CLICK_TRACKING_ATTRIBUTE)), e
            },
            getClickTrackingParent: function(t) {
                var e = s(t, u.LEGACY_CLICK_TRACKING_ATTRIBUTE) || s(t, u.ENABLE_STORE_CLICK_TRACKING);
                return e
            },
            getClickTrackingElements: function(t) {
                return n("vulture")("UD4mgJGkBuRrGcZUyC1Vmuz5VdU="), t.querySelectorAll("[" + u.LEGACY_CLICK_TRACKING_ATTRIBUTE + "], [" + u.ENABLE_STORE_CLICK_TRACKING + "]")
            },
            getParentByAttributeOrDataStoreKey: function(t, r, o) {
                for (; t && (!t.getAttribute || !t.getAttribute(r)) && n("cr:6669").get(t, o) === void 0;) t = t.parentNode;
                return t
            }
        },
        c = {
            "data-ft": u.getDataFt,
            "data-xt-vimp": function(t) {
                return u.getDataAttributeGeneric(t, "data-xt-vimp", "data-xt-vimp")
            },
            "data-ad": function(t) {
                return u.getDataAttributeGeneric(t, "data-ad", "data-ad")
            },
            "data-xt": function(t) {
                return u.getDataAttributeGeneric(t, "data-xt", "data-xt")
            }
        },
        d = {
            "data-ft": u.setDataFt,
            "data-xt": function(t, r) {
                n("vulture")("1Ugsn9aTvy7Oqk3EO6sw5w69Kt0="), n("cr:6669").set(t, "data-xt", r)
            }
        };
    a.exports = u
}), null)