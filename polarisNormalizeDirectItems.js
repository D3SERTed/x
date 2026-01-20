__d("polarisNormalizeDirectItems", ["normalizr", "polarisNormalizeDirectUsers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = new(o("normalizr")).schema.Entity("items", {
        caption: {
            user: (e = o("polarisNormalizeDirectUsers")).userSchema
        },
        direct_media_share: {
            media: {
                user: e.userSchema
            }
        },
        guide_share: {
            guide_summary: {
                owner: e.userSchema
            }
        },
        hashtag: {
            media: {
                caption: {
                    user: e.userSchema
                },
                user: e.userSchema
            }
        },
        media_share: {
            user: e.userSchema
        },
        reel_share: {
            media: {
                user: e.userSchema
            }
        },
        story_share: {
            media: {
                user: e.userSchema
            }
        }
    }, {
        idAttribute: function(t) {
            return t.item_id
        },
        processStrategy: function(t) {
            var e, n, r, o, a = babelHelpers.extends({}, t, {
                    id: t.item_id,
                    user_id: String(t.user_id)
                }),
                i = (e = a.reactions) == null ? void 0 : e.likes,
                l = (n = a.reactions) == null ? void 0 : n.emojis;
            i != null && (a.reactions = babelHelpers.extends({}, a.reactions, {
                likes: a.reactions.likes.map(function(e) {
                    return babelHelpers.extends({}, e, {
                        sender_id: String(e.sender_id)
                    })
                })
            })), l != null && (a.reactions = babelHelpers.extends({}, a.reactions, {
                emojis: a.reactions.emojis.map(function(e) {
                    return babelHelpers.extends({}, e, {
                        sender_id: String(e.sender_id)
                    })
                })
            }));
            var s = (r = a.reel_share) == null ? void 0 : r.mentioned_user_id;
            s && (a.reel_share.mentioned_user_id = String(s));
            var u = (o = a.reel_share) == null ? void 0 : o.reel_owner_id;
            return u && (a.reel_share.reel_owner_id = String(u)), delete a.item_id, a
        }
    });
    s.define({
        replied_to_message: s
    });

    function u(e) {
        return o("normalizr").normalize(e, [s])
    }
    l.itemSchema = s, l.normalizeDirectItems = u
}), 98)