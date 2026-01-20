__d("polarisNormalizeMapPins", ["normalizr", "nullthrows", "polarisNormalizeReels"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("locationDicts", {}, {
            idAttribute: function(t) {
                return String(t.pk)
            },
            processStrategy: function(t) {
                return babelHelpers.extends({}, t, {
                    id: String(r("nullthrows")(t.pk))
                })
            }
        }),
        s = new(o("normalizr")).schema.Entity("pinDicts", {
            location: e,
            story: o("polarisNormalizeReels").reelSchema
        }, {
            idAttribute: function(t) {
                return String(t.media_id)
            },
            processStrategy: function(t) {
                return babelHelpers.extends({}, t, {
                    id: String(r("nullthrows")(t.media_id))
                })
            }
        });

    function u(e) {
        return o("normalizr").normalize(e, [s])
    }
    l.locationSchema = e, l.pinSchema = s, l.normalizeMapPins = u
}), 98)