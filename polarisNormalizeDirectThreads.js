__d("polarisNormalizeDirectThreads", ["normalizr", "polarisNormalizeDirectItems", "polarisNormalizeDirectUsers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("threads", {
        inviter: o("polarisNormalizeDirectUsers").userSchema,
        items: [o("polarisNormalizeDirectItems").itemSchema],
        last_permanent_item: o("polarisNormalizeDirectItems").itemSchema,
        left_users: [o("polarisNormalizeDirectUsers").userSchema],
        users: [o("polarisNormalizeDirectUsers").userSchema]
    }, {
        idAttribute: function(t) {
            return t.thread_id
        },
        processStrategy: function(t) {
            var e = {};
            t.last_seen_at != null && Object.keys(t.last_seen_at).forEach(function(n) {
                var r = t.last_seen_at[n];
                e[n] = babelHelpers.extends({}, r, {
                    timestamp: Number(r.timestamp)
                })
            });
            var n = babelHelpers.extends({}, t, {
                admin_user_ids: t.admin_user_ids ? t.admin_user_ids.map(function(e) {
                    return String(e)
                }) : [],
                encoded_server_data_info: t.encoded_server_data_info,
                id: t.thread_id,
                last_seen_at: e,
                users_typing: new Map,
                viewer_id: String(t.viewer_id)
            });
            return delete n.thread_v2_id, delete n.thread_id, n
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.default = s
}), 98)