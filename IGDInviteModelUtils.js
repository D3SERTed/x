__d("IGDInviteModelUtils", ["fbt", "I64", "IGDContactSearchDialogType.flow", "LSContactReachabilityStatusType", "LSIntEnum", "gkx", "qex", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = {
            REACHABLE: 0,
            REACHABLE_INVITE_MODEL_TEXT_ONLY: 7,
            REACHABLE_INVITE_MODEL_TEXT_ONLY_AND_BANNER: 8,
            UNREACHABLE_INVITE_LIMIT_REACHED: 5,
            UNREACHABLE_INVITE_MODEL_BLOCK_COMPOSER: 13
        },
        d = function() {
            return r("gkx")("8574") === !0
        },
        m = function() {
            return r("qex")._("3691") === !0
        },
        p = function() {
            return r("gkx")("8574") === !0
        };

    function _(t) {
        var n = o("react-compiler-runtime").c(2);
        if (t == null) return !1;
        var a = d(),
            i = p();
        if (!a && !i) return !1;
        var l;
        return n[0] !== t ? (l = (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_BLOCK), t) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_BANNER), t) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY_AND_BANNER), t) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY), t) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_MODEL_BLOCK_COMPOSER), t), n[0] = t, n[1] = l) : l = n[1], l
    }
    var f = function(n) {
            if (n == null) return !1;
            var t = d(),
                a = p();
            return (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_BANNER), n) && t && !a || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY_AND_BANNER), n) && (t || a)
        },
        g = function(n) {
            if (n == null) return !1;
            var t = p();
            return ((e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_BANNER), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_BLOCK), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY), n)) && t
        },
        h = function(n) {
            if (n == null) return !1;
            var t = d(),
                a = p();
            return (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_BLOCK), n) && t && !a || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_MODEL_BLOCK_COMPOSER), n) && (t || a)
        },
        y = function(n, a) {
            if (n == null || !m()) return !1;
            var t = d(),
                i = p(),
                l = t && !i && (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_BLOCK), n);
            if (a === o("IGDContactSearchDialogType.flow").IGDContactSearchDialogType.FORWARD_MESSAGE) {
                var s = i && ((e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_BANNER), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY_AND_BANNER), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_BLOCK), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_MODEL_BLOCK_COMPOSER), n));
                return l || s
            } else if (a === o("IGDContactSearchDialogType.flow").IGDContactSearchDialogType.SHARESHEET) {
                var c = i && ((e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").REACHABLE_INVITE_MODEL_TEXT_ONLY_AND_BANNER), n) || (e || (e = o("I64"))).equal((u || (u = o("LSIntEnum"))).ofNumber(r("LSContactReachabilityStatusType").UNREACHABLE_INVITE_MODEL_BLOCK_COMPOSER), n));
                return l || c
            }
            return !1
        },
        C = function(t) {
            if (t == null || !m()) return !1;
            var e = d(),
                n = p(),
                r = e && !n && c.UNREACHABLE_INVITE_LIMIT_REACHED === t,
                o = n && (c.REACHABLE_INVITE_MODEL_TEXT_ONLY_AND_BANNER === t || c.UNREACHABLE_INVITE_MODEL_BLOCK_COMPOSER === t);
            return r || o
        },
        b = function(t, n) {
            return n === o("IGDContactSearchDialogType.flow").IGDContactSearchDialogType.FORWARD_MESSAGE ? s._( /*BTDS*/ "You can't forward this to {username} until they accept your invitation to chat", [s._param("username", t)]) : s._( /*BTDS*/ "You can't share this to {username} until they accept your invitation to chat", [s._param("username", t)])
        },
        v = function(t) {
            return t === o("IGDContactSearchDialogType.flow").IGDContactSearchDialogType.FORWARD_MESSAGE ? s._( /*BTDS*/ "This message can't be forwarded") : s._( /*BTDS*/ "This message can't be shared")
        },
        S = function(t) {
            var e = new Map,
                n = new Map;
            for (var r of t) {
                var o = r[0],
                    a = r[1];
                a.type === "thread" || a.candidate.isGroupCreationReachable !== !1 ? e.set(o, a) : n.set(o, a)
            }
            return {
                reachableRecipients: e,
                unreachableRecipients: n
            }
        };
    l.shouldUseInviteModel = d, l.shouldUseInviteModelV2 = p, l.useHasInviteModelEnabled = _, l.shouldShowTextOnlyComposerWithBanner = f, l.shouldShowTextOnlyComposer = g, l.shouldShowBlockComposer = h, l.shouldDisableSharingOrForwarding = y, l.shouldDisableSharingForSharesheetV3 = C, l.getDisableSharingOrForwardingBody = b, l.getDisableSharingOrForwardingTitle = v, l.filterRecipientsByGroupCreationReachability = S
}), 226)