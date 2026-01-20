__d("MAWDbSchema.restore", ["MAWDbSchema", "MAWGetDbVersion", "objectEntries", "sortBy"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        e2ee_appData: !0,
        e2ee_appMeta: !0,
        e2ee_browserEncryptionMeta: !0,
        e2ee_chunk: !0,
        e2ee_collectionVersions: !0,
        e2ee_deletedMessages: !0,
        e2ee_deviceChangeAlerts: !0,
        e2ee_dyiBatch: !0,
        e2ee_ebMessageRestoreTasks: !0,
        e2ee_ebMsgRanges: !0,
        e2ee_ebUploadQueue: !0,
        e2ee_editMsgHistory: !0,
        e2ee_encryptionMetaV3: !0,
        e2ee_ephemeralSettings: !0,
        e2ee_existingUsers: !0,
        e2ee_ftsBackloggedMessages: !0,
        e2ee_ftsEncryptionMeta: !0,
        e2ee_ftsIndexV3: !0,
        e2ee_ftsPurgeBacklog: !0,
        e2ee_ftsPurgeThreadBacklog: !0,
        e2ee_groupInfo: !0,
        e2ee_groupInvites: !0,
        e2ee_historySyncQRCodeData: !0,
        e2ee_historySyncQRCodeSecretKey: !0,
        e2ee_igMessageAuxiliaryInfo: !0,
        e2ee_media: !0,
        e2ee_mediaBackup: !0,
        e2ee_messages: !0,
        e2ee_missingKeys: !0,
        e2ee_participants: !0,
        e2ee_pendingMessageStanzaQueue: !0,
        e2ee_pendingMutations: !0,
        e2ee_pendingReceipts: !0,
        e2ee_pendingStanzas: !0,
        e2ee_poll: !0,
        e2ee_reactions: !0,
        e2ee_receiverFetchInfo: !0,
        e2ee_syncActions: !0,
        e2ee_syncKeys: !0,
        e2ee_threads: !0,
        e2ee_unrenderedMessages: !0,
        e2ee_xma: !0
    };

    function s(e) {
        var t = Object.fromEntries(r("objectEntries")(e.indexes).filter(function(e) {
                var t = e[1];
                return t.multiEntry_DO_NOT_USE !== !0
            }).map(function(t) {
                var n = t[0],
                    r = t[1];
                return [n, {
                    columns: [].concat(r.columns, r.unique !== !1 ? [] : e.primaryKey),
                    predicate: r.predicate
                }]
            })),
            n = {
                auto_increment: e.autoIncrement === !0,
                indexes: t,
                name: e.name,
                primary_key: e.primaryKey
            };
        return n
    }
    var u = r("sortBy")(Array.from(o("MAWDbSchema").dbSchema.entries()), function(e) {
            var t = e[0];
            return t
        }).map(function(e) {
            var t = e[0],
                n = e[1];
            return {
                schema: n,
                version: t
            }
        }),
        c = function(t) {
            return Array.from(u.filter(function(e) {
                return e.version <= t && e.schema != null
            }).reduce(function(e, t) {
                var n;
                return (n = t.schema) == null || n.forEach(function(t) {
                    if (t.removed === !0) {
                        e.delete(t.name);
                        return
                    }
                    e.set(t.name, s(t))
                }), e
            }, new Map).values())
        },
        d = c(o("MAWGetDbVersion").getArmadilloDbVersion());
    l.msgrDbStores = e, l.getSchemaForVersion = c, l.clientSchema = d
}), 98)