__d("polarisNormalizeLiveBroadcasts", ["normalizr", "polarisNormalizeLiveUsers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("broadcasts", {
        broadcast_owner: o("polarisNormalizeLiveUsers").userSchema,
        cobroadcasters: [o("polarisNormalizeLiveUsers").userSchema]
    }, {
        idAttribute: function(t) {
            return t.id
        },
        processStrategy: function(t) {
            var e;
            return babelHelpers.extends({}, t, {
                broadcast_owner_username: t.broadcast_owner.username,
                id: String(t.id) || String(t.pk),
                is_affiliate: ((e = t.affiliate_info) == null ? void 0 : e.disclosure_tag) != null,
                media_id: t.media_id != null && t.media_id.indexOf("_") > 0 ? t.media_id.substring(0, t.media_id.indexOf("_")) : t.media_id,
                sponsor_tags: t.sponsor_tags ? t.sponsor_tags.map(function(e) {
                    return t.sponsor = {
                        id: String(e.sponsor_id),
                        username: e.username
                    }
                }) : []
            })
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.default = s
}), 98)