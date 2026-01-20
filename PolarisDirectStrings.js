__d("PolarisDirectStrings", ["fbt", "PolarisDirectConstants"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d = "Instagram",
        m = "Direct",
        p = "Direct",
        _ = s._( /*BTDS*/ "Chats"),
        f = s._( /*BTDS*/ "Write a message..."),
        g = s._( /*BTDS*/ "Inbox"),
        h = s._( /*BTDS*/ "Message Requests"),
        y = s._( /*BTDS*/ "Partnership messages"),
        C = s._( /*BTDS*/ "New message"),
        b = s._( /*BTDS*/ "Next"),
        v = s._( /*BTDS*/ "To:"),
        S = s._( /*BTDS*/ "Search..."),
        R = s._( /*BTDS*/ "Send"),
        L = s._( /*BTDS*/ "Send message"),
        E = s._( /*BTDS*/ "Like"),
        k = s._( /*BTDS*/ "Add Photo or Video"),
        I = s._( /*BTDS*/ "Emoji"),
        T = s._( /*BTDS*/ "Voice Clip"),
        D = s._( /*BTDS*/ "Message..."),
        x = s._( /*BTDS*/ "Requests aren't marked as seen until you accept them."),
        $ = s._( /*BTDS*/ "No Messages"),
        P = s._( /*BTDS*/ "Start a Message"),
        N = s._( /*BTDS*/ "Messages"),
        M = s._( /*BTDS*/ "Suggested"),
        w = s._( /*BTDS*/ "Message Unavailable"),
        A = s._( /*BTDS*/ "Use the Instagram app to view this type of message."),
        F = s._( /*BTDS*/ "Use the Instagram app to see this type of message."),
        O = s._( /*BTDS*/ "Use the Instagram app to see this message"),
        B = s._( /*BTDS*/ "There was a problem loading your inbox."),
        W = s._( /*BTDS*/ "1 post");

    function q(e) {
        return s._( /*BTDS*/ "{count} posts", [s._param("count", e)])
    }
    var U = s._( /*BTDS*/ "View Thread Details"),
        V = s._( /*BTDS*/ "Video call"),
        H = s._( /*BTDS*/ "Audio call"),
        G = s._( /*BTDS*/ "Join"),
        z = s._( /*BTDS*/ "Join Call"),
        j = s._( /*BTDS*/ "Decline Call"),
        K = s._( /*BTDS*/ "Navigate back to chat from thread details"),
        Q = s._( /*BTDS*/ "Details"),
        X = s._( /*BTDS*/ "Add People"),
        Y = s._( /*BTDS*/ "Members"),
        J = s._( /*BTDS*/ "Mute messages"),
        Z = s._( /*BTDS*/ "Mute Call Notifications"),
        ee = s._( /*BTDS*/ "Done"),
        te = s._( /*BTDS*/ "Group Name"),
        ne = s._( /*BTDS*/ "Group name text input"),
        re = s._( /*BTDS*/ "Add a name"),
        oe = s._( /*BTDS*/ "Leave"),
        ae = s._( /*BTDS*/ "Block"),
        ie = s._( /*BTDS*/ "Unblock"),
        le = s._( /*BTDS*/ "They won't be able to find your profile, posts or story on Instagram. Instagram won't let them know you blocked them.");

    function se(e) {
        return s._( /*BTDS*/ "Block {username}?", [s._param("username", e)])
    }

    function ue(e) {
        return s._( /*BTDS*/ "Unblock {username}?", [s._param("username", e)])
    }

    function ce(e) {
        return s._( /*BTDS*/ "{username} and other accounts they may have or create will now be able to request to follow and message you on Instagram. They won't be notified that you unblocked them.", [s._param("username", e)])
    }
    var de = s._( /*BTDS*/ "Report"),
        me = s._( /*BTDS*/ "Unsend"),
        pe = s._( /*BTDS*/ "Unsend Message?"),
        _e = s._( /*BTDS*/ "This will remove the message for everyone but people may have seen it already. Unsent messages may still be included if the conversation is reported."),
        fe = s._( /*BTDS*/ "Image is blurred to protect you from unwanted content."),
        ge = s._( /*BTDS*/ "Tap to see preview."),
        he = s._( /*BTDS*/ "Tap to reveal."),
        ye = s._( /*BTDS*/ "Toggle selection"),
        Ce = s._( /*BTDS*/ "Disappearing Message"),
        be = s._( /*BTDS*/ "Live Video"),
        ve = s._( /*BTDS*/ "Watch live video"),
        Se = s._( /*BTDS*/ "Video Chat"),
        Re = s._( /*BTDS*/ "Video call started"),
        Le = s._( /*BTDS*/ "Video call ended"),
        Ee = s._( /*BTDS*/ "Missed video call"),
        ke = s._( /*BTDS*/ "Audio call started"),
        Ie = s._( /*BTDS*/ "Audio call ended"),
        Te = s._( /*BTDS*/ "Missed audio call"),
        De = s._( /*BTDS*/ "Tap to Call Back"),
        xe = s._( /*BTDS*/ "Poll"),
        $e = s._( /*BTDS*/ "IGTV Video"),
        Pe = s._( /*BTDS*/ "Voice Message"),
        Ne = s._( /*BTDS*/ "GIF"),
        Me = (e = {}, e[(c = o("PolarisDirectConstants")).ThreadItemType.PROFILE] = s._( /*BTDS*/ "Profile"), e[c.ThreadItemType.RAVEN_MEDIA] = Ce, e[c.ThreadItemType.LIVE_VIDEO_SHARE] = be, e[c.ThreadItemType.LIVE_INVITE_GUEST] = be, e[c.ThreadItemType.LIVE_VIEWER_INVITE] = be, e[c.ThreadItemType.PRODUCT] = w, e[c.ThreadItemType.PRODUCT_SHARE] = w, e[c.ThreadItemType.VIDEO_CALL_EVENT] = Se, e[c.ThreadItemType.POLL_VOTE] = xe, e[c.ThreadItemType.FELIX_SHARE] = $e, e[c.ThreadItemType.ANIMATED_MEDIA] = Ne, e[c.ThreadItemType.VOICE_MEDIA] = Pe, e),
        we = (u = {}, u[c.ThreadItemType.PROFILE] = O, u[c.ThreadItemType.RAVEN_MEDIA] = F, u[c.ThreadItemType.LIVE_VIDEO_SHARE] = F, u[c.ThreadItemType.LIVE_INVITE_GUEST] = F, u[c.ThreadItemType.LIVE_VIEWER_INVITE] = F, u[c.ThreadItemType.PRODUCT] = O, u[c.ThreadItemType.PRODUCT_SHARE] = O, u[c.ThreadItemType.VIDEO_CALL_EVENT] = F, u[c.ThreadItemType.POLL_VOTE] = F, u[c.ThreadItemType.FELIX_SHARE] = F, u[c.ThreadItemType.ANIMATED_MEDIA] = F, u[c.ThreadItemType.VOICE_MEDIA] = F, u),
        Ae = s._( /*BTDS*/ "Share");

    function Fe(e) {
        return s._( /*BTDS*/ "{username} is typing...", [s._param("username", e)])
    }

    function Oe(e) {
        return s._( /*BTDS*/ "{numberOfUsers} people are typing...", [s._param("numberOfUsers", e)])
    }

    function Be(e) {
        return s._( /*BTDS*/ "+ {remainingUserCount}", [s._param("remainingUserCount", e)])
    }
    var We = s._( /*BTDS*/ "Sent"),
        qe = s._( /*BTDS*/ "Direct"),
        Ue = s._( /*BTDS*/ "Something went wrong. Please try again."),
        Ve = s._( /*BTDS*/ "Message");

    function He(e) {
        return s._( /*BTDS*/ "You blocked {username}.", [s._param("username", e)])
    }
    var Ge = s._( /*BTDS*/ "Delete chat."),
        ze = s._( /*BTDS*/ "Your Messages"),
        je = s._( /*BTDS*/ "Send a message to start a chat."),
        Ke = s._( /*BTDS*/ "Delete Chat?"),
        Qe = s._( /*BTDS*/ "Deleting removes the chat from your inbox, but no one else's inbox."),
        Xe = s._( /*BTDS*/ "Delete Chat"),
        Ye = s._( /*BTDS*/ "Delete"),
        Je = s._( /*BTDS*/ "Delete Item"),
        Ze = s._( /*BTDS*/ "Leave Chat"),
        et = s._( /*BTDS*/ "You won't get messages from this group unless someone adds you back to the chat."),
        tt = s._( /*BTDS*/ "End Channel");

    function nt(e) {
        return s._( /*BTDS*/ "Move messages from {username} into:", [s._param("username", e)])
    }
    var rt = s._( /*BTDS*/ "Primary"),
        ot = s._( /*BTDS*/ "General"),
        at = s._( /*BTDS*/ "Preview of pasted item"),
        it = s._( /*BTDS*/ "Message Requests"),
        lt = s._( /*BTDS*/ "These messages are from people you've restricted or don't follow. They won't know you viewed their request until you allow them to message you."),
        st = s._( /*BTDS*/ "Accept");

    function ut(e) {
        return s._( /*BTDS*/ "Do you want to allow {username} to send you messages from now on? They'll only know you've seen their request if you accept it.", [s._param("username", e)])
    }

    function ct(e, t) {
        return s._( /*BTDS*/ "{follower count} followers {media count} posts", [s._param("follower count", e), s._param("media count", t)])
    }
    var dt = s._( /*BTDS*/ "Delete All?"),
        mt = s._( /*BTDS*/ "Delete All");

    function pt(e) {
        return s._( /*BTDS*/ "These {numMessages} messages will be deleted.", [s._param("numMessages", e)])
    }
    var _t = s._( /*BTDS*/ "Admin"),
        ft = s._( /*BTDS*/ "Remove From Group"),
        gt = s._( /*BTDS*/ "Make Admin"),
        ht = s._( /*BTDS*/ "Remove as admin"),
        yt = s._( /*BTDS*/ "Primary"),
        Ct = s._( /*BTDS*/ "General"),
        bt = s._( /*BTDS*/ "Move"),
        vt = s._( /*BTDS*/ "Move to General"),
        St = s._( /*BTDS*/ "Move to Primary"),
        Rt = s._( /*BTDS*/ "Moved to General"),
        Lt = s._( /*BTDS*/ "Moved to Primary"),
        Et = s._( /*BTDS*/ "They can't see when you're online or when you've read their messages. You can unrestrict them from their profile."),
        kt = s._( /*BTDS*/ "Go to Profile");

    function It(e, t, n) {
        return e ? t ? s._( /*BTDS*/ "The group won't know it's been moved. You can move the group back to Primary any time.") : s._( /*BTDS*/ "The group won't know it's been moved. You can move the group back to General any time.") : t ? s._( /*BTDS*/ "{username} won't know they've been moved. You can move them back to Primary anytime.", [s._param("username", n)]) : s._( /*BTDS*/ "{username} won't know they've been moved. You can move them back to General anytime.", [s._param("username", n)])
    }
    var Tt = s._( /*BTDS*/ "Your General Messages"),
        Dt = s._( /*BTDS*/ "Notifications are off for messages you move here, but you can turn them on anytime."),
        xt = s._( /*BTDS*/ "Go to Notification Settings"),
        $t = s._( /*BTDS*/ "Reactions"),
        Pt = s._( /*BTDS*/ "Tap to remove"),
        Nt = s._( /*BTDS*/ "Select to remove"),
        Mt = s._( /*BTDS*/ "Forwarded a message"),
        wt = s._( /*BTDS*/ "You forwarded a message");

    function At(e) {
        return s._( /*BTDS*/ "{username} forwarded a message", [s._param("username", e)])
    }
    var Ft = s._( /*BTDS*/ "Forward"),
        Ot = s._( /*BTDS*/ "Replied to"),
        Bt = s._( /*BTDS*/ "You replied"),
        Wt = s._( /*BTDS*/ "Replied to themself"),
        qt = s._( /*BTDS*/ "Replied to you"),
        Ut = s._( /*BTDS*/ "You replied to yourself"),
        Vt = s._( /*BTDS*/ "Reply"),
        Ht = s._( /*BTDS*/ "Edit options"),
        Gt = s._( /*BTDS*/ "Replying to yourself");

    function zt(e) {
        return s._( /*BTDS*/ "Replying to {username}", [s._param("username", e)])
    }

    function jt(e) {
        return s._( /*BTDS*/ "{username} replied to you", [s._param("username", e)])
    }

    function Kt(e, t) {
        return s._( /*BTDS*/ "{replierUsername} replied to {recipientUsername}", [s._param("replierUsername", e), s._param("recipientUsername", t)])
    }

    function Qt(e) {
        return s._( /*BTDS*/ "{replierUsername} replied to themself", [s._param("replierUsername", e)])
    }

    function Xt(e) {
        return s._( /*BTDS*/ "You replied to {username}", [s._param("username", e)])
    }

    function Yt(e, t) {
        return s._( /*BTDS*/ "\u0040{senderUsername} sent \u0040{storyAuthorUsername}'s story", [s._param("senderUsername", e), s._param("storyAuthorUsername", t)])
    }
    var Jt = s._( /*BTDS*/ "Story unavailable"),
        Zt = s._( /*BTDS*/ "Photo"),
        en = s._( /*BTDS*/ "Video"),
        tn = s._( /*BTDS*/ "Post"),
        nn = s._( /*BTDS*/ "You've blocked someone in this group. If you stay in this group, you'll be able to see their messages and they can see yours."),
        rn = s._( /*BTDS*/ "If you stay in this group, you'll see messages from accounts that you've restricted."),
        on = s._( /*BTDS*/ "Someone you've blocked is in this chat");

    function an(e) {
        return s._( /*BTDS*/ "{number of blocked users} accounts you've blocked are in this chat", [s._param("number of blocked users", e)])
    }
    var ln = s._( /*BTDS*/ "Someone you restricted is in this chat");

    function sn(e) {
        var t = e.secondaryName != null ? " (" + e.secondaryName + ")" : "";
        return e.name + t
    }

    function un(e) {
        var t = e.length;
        if (t > 2) {
            var n = t - 2,
                r = sn(e[0]),
                o = sn(e[1]);
            return s._( /*BTDS*/ {
                "*": "This chat includes {first blocked user}, {second blocked user}, and {number of other blocked users} others you blocked. You can leave the chat if you don't want to interact with them.",
                "_1": "This chat includes {first blocked user}, {second blocked user}, and {number of other blocked users} other you blocked. You can leave the chat if you don't want to interact with them."
            }, [s._plural(n), s._param("first blocked user", r), s._param("second blocked user", o), s._param("number of other blocked users", n)])
        } else if (t === 2) {
            var a = sn(e[0]),
                i = sn(e[1]);
            return s._( /*BTDS*/ "This chat includes {first blocked user} and {second blocked user}. You can leave the chat if you don't want to interact with them.", [s._param("first blocked user", a), s._param("second blocked user", i)])
        } else if (t === 1) {
            var l = sn(e[0]);
            return s._( /*BTDS*/ "This chat includes {username}. You can leave the chat if you don't want to interact with them.", [s._param("username", l)])
        } else return nn
    }

    function cn(e) {
        var t = e.length;
        if (t > 2) {
            var n = t - 2,
                r = sn(e[0]),
                o = sn(e[1]);
            return s._( /*BTDS*/ {
                "*": "This chat includes {first restricted user}, {second restricted user}, and {number of other restricted users} others you restricted. You can leave the chat if you don't want to interact with them.",
                "_1": "This chat includes {first restricted user}, {second restricted user}, and {number of other restricted users} other you restricted. You can leave the chat if you don't want to interact with them."
            }, [s._plural(n), s._param("first restricted user", r), s._param("second restricted user", o), s._param("number of other restricted users", n)])
        } else if (t === 2) {
            var a = sn(e[0]),
                i = sn(e[1]);
            return s._( /*BTDS*/ "This chat includes {first restricted user} and {second restricted user}. You can leave the chat if you don't want to interact with them.", [s._param("first restricted user", a), s._param("second restricted user", i)])
        } else if (t === 1) {
            var l = sn(e[0]);
            return s._( /*BTDS*/ "This chat includes {username}. You can leave the chat if you don't want to interact with them.", [s._param("username", l)])
        } else return rn
    }
    var dn = s._( /*BTDS*/ "Learn more"),
        mn = s._( /*BTDS*/ "Stay in group"),
        pn = s._( /*BTDS*/ "Send separately"),
        _n = s._( /*BTDS*/ "See all messages"),
        fn = s._( /*BTDS*/ "Direct messaging - 1 new notification link");

    function gn(e) {
        return s._( /*BTDS*/ "Direct messaging - {notificationCount} new notifications link", [s._param("notificationCount", e)])
    }
    l.INSTAGRAM_APP_NAME = d, l.DIRECT_NAME = m, l.INSTAGRAM_DIRECT_NAME = p, l.CHATS_TITLE = _, l.COMMENT_INPUT_PLACEHOLDER = f, l.INBOX_STRING = g, l.MESSAGE_REQUESTS_STRING = h, l.PARTNERSHIP_MESSAGES = y, l.NEW_MESSAGE_STRING = C, l.NEXT_STRING = b, l.TO_LABEL_STRING = v, l.SEARCH_USER_BOX_PLACEHOLDER = S, l.SEND_BUTTON_STRING = R, l.SEND_MESSAGE_STRING_V2 = L, l.LIKE_BUTTON_ALT_TEXT = E, l.ADD_PHOTO_BUTTON_ALT_TEXT = k, l.EMOJI_BUTTON_ALT_TEXT = I, l.VOICE_CLIP_RECORDER_ICON_ALT_TEXT = T, l.MESSAGE_TEXT_FIELD_PLACEHOLDER = D, l.PENDING_REQUESTS_HEADER_V2 = x, l.NO_MESSAGES = $, l.NEW_MESSAGE_BUTTON = P, l.MESSAGES_HEADER = N, l.SUGGESTED_HEADER = M, l.UNSUPPORTED_MEDIA_TITLE = w, l.UNSUPPORTED_MEDIA_BODY_V2 = A, l.INBOX_LOAD_ERROR = B, l.SINGLE_MEDIA_COUNT_POST = W, l.mediaCountPosts = q, l.VIEW_THREAD_DETAILS_STRING = U, l.VIDEO_CALL_STRING = V, l.AUDIO_CALL_STRING = H, l.JOIN_STRING = G, l.JOIN_CALL_MODAL_STRING = z, l.DECLINE_CALL_MODAL_STRING = j, l.NAVIGATE_BACK_FROM_THREAD_DETAILS_VIEW_STRING = K, l.DETAILS_STRING = Q, l.ADD_PEOPLE_STRING = X, l.MEMBERS_STRING = Y, l.MUTE_MESSAGES_STRING = J, l.MUTE_CALL_NOTIFICATIONS_STRING = Z, l.DONE_STRING = ee, l.GROUP_NAME_STRING = te, l.GROUP_NAME_TEXT_INPUT = ne, l.ADD_A_NAME_STRING = re, l.LEAVE_CONFIRMATION_STRING = oe, l.BLOCK_USER_STRING = ae, l.UNBLOCK_USER_STRING = ie, l.BLOCK_USER_CONFIRMATION_STRING = le, l.blockUserConfirmationTitle = se, l.unblockUserConfirmationTitle = ue, l.unblockUserConfirmationBody = ce, l.REPORT_USER_STRING = de, l.UNSEND_MESSAGE = me, l.UNSEND_MESSAGE_TITLE = pe, l.UNSEND_MESSAGE_BODY = _e, l.IMAGE_IS_BLURRED = fe, l.TAP_TO_PREVIEW = ge, l.TAP_TO_REVEAL = he, l.TOGGLE_SELECTION = ye, l.WATCH_LIVE_VIDEO = ve, l.VIDEO_CALL_STARTED = Re, l.VIDEO_CALL_ENDED = Le, l.MISSED_VIDEO_CALL = Ee, l.AUDIO_CALL_STARTED = ke, l.AUDIO_CALL_ENDED = Ie, l.MISSED_AUDIO_CALL = Te, l.CALL_BACK = De, l.VOICE_MESSAGE = Pe, l.UNSUPPORTED_MESSAGE_TYPE_TO_TITLE = Me, l.UNSUPPORTED_MESSAGE_TYPE_TO_BODY = we, l.SHARE_TITLE = Ae, l.typingIndicatorInGroupForSingleUser = Fe, l.typingIndicatorInGroupForMultipleUsers = Oe, l.remainingUsersLiked = Be, l.SENT_TOAST_TEXT = We, l.DIRECT_BUTTON_ALT_TEXT = qe, l.GENERIC_ERROR_MESSAGE = Ue, l.MESSAGE_STRING = Ve, l.blockedUser = He, l.DELETE_CHAT = Ge, l.NO_MESSAGES_SELECTED = ze, l.CHOOSE_EXISTING_MESSAGE = je, l.DELETE_CHAT_TITLE = Ke, l.DELETE_CHAT_BODY = Qe, l.DELETE_CHAT_BUTTON = Xe, l.DELETE_BUTTON = Ye, l.DELETE_ITEM_TEXT = Je, l.LEAVE_CHAT_STRING = Ze, l.LEAVE_CHAT_CONFIRMATION_STRING = et, l.END_CHANNEL_BUTTON = tt, l.acceptThreadIGDProTitle = nt, l.ACCEPT_THREAD_IGD_PRO_PRIMARY_STRING = rt, l.ACCEPT_THREAD_IGD_PRO_GENERAL_STRING = ot, l.PASTED_ITEM_PREVIEW = at, l.PENDING_REQUESTS_TITLE = it, l.PENDING_REQUESTS_BODY_RESTRICT_ENABLED = lt, l.ACCEPT_STRING = st, l.pendingRequestBodyV2 = ut, l.pendingRequestSubtitle = ct, l.DELETE_ALL_TITLE = dt, l.DELETE_ALL = mt, l.deleteAllMessages = pt, l.ADMIN_TITLE = _t, l.REMOVE_FROM_GROUP = ft, l.MAKE_ADMIN = gt, l.REMOVE_AS_ADMIN = ht, l.PRIMARY_DIRECT_FOLDER = yt, l.GENERAL_DIRECT_FOLDER = Ct, l.MOVE_BUTTON = bt, l.MOVE_CHAT_TO_GENERAL_STRING = vt, l.MOVE_CHAT_TO_PRIMARY_STRING = St, l.MOVED_CHAT_TO_GENERAL_STRING = Rt, l.MOVED_CHAT_TO_PRIMARY_STRING = Lt, l.RESTRICTED_THREAD_ACTION_BODY = Et, l.RESTRICTED_THREAD_GO_TO_PROFILE_CTA = kt, l.moveThreadBody = It, l.YOUR_GENERAL_MESSAGES = Tt, l.NOTIFICATIONS_ARE_OFF = Dt, l.GO_TO_NOTIFICATIONS = xt, l.REACTIONS = $t, l.TAP_TO_REMOVE = Pt, l.SELECT_TO_REMOVE = Nt, l.FORWARDED_A_MESSAGE = Mt, l.YOU_FORWARDED_A_MESSAGE = wt, l.userForwardedAMessage = At, l.FORWARD = Ft, l.REPLIED_TO = Ot, l.YOU_REPLIED = Bt, l.REPLIED_TO_THEMSELVES = Wt, l.REPLIED_TO_YOU = qt, l.YOU_REPLIED_TO_YOURSELF = Ut, l.REPLY_ALT_TEXT = Vt, l.ADMIN_ACTIONS_ALT_TEXT = Ht, l.REPLY_TO_YOURSELF = Gt, l.replyToUser = zt, l.userRepliedToYou = jt, l.userRepliedToUser = Kt, l.userRepliedToThemselves = Qt, l.youRepliedToUser = Xt, l.userSharedStory = Yt, l.EXPIRED_STORY = Jt, l.PHOTO = Zt, l.VIDEO = en, l.INSTAGRAM_POST = tn, l.STAY_IN_GROUP_BLOCKED = nn, l.STAY_IN_GROUP_RESTRICTED = rn, l.BLOCKED_IN_CHAT = on, l.blockedInChatMultipleTitle = an, l.RESTRICTED_IN_CHAT = ln, l.blockedInChatBody = un, l.restrictedInChatBody = cn, l.LEARN_MORE = dn, l.STAY_IN_GROUP = mn, l.SEND_SEPARATELY_BUTTON_STRING = pn, l.SEE_ALL_MESSAGES_BUTTON_STRING = _n, l.DIRECT_BADGE_NOTIFICATION_SINGLE_ALT_TEXT = fn, l.directBadgeNotificationMultipleAltText = gn
}), 226)