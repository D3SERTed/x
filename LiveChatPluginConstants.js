__d("LiveChatPluginConstants", ["$InternalEnum"], function(e, t, n, r, o, a) {
    "use strict";
    e = "LiveChatEvent/", n = "mqtt", r = t("$InternalEnum")({
        CONNECTED: "Connected",
        CONNECTING: "Connecting",
        DISCONNECTED: "Disconnected"
    }), o = 250, t = e + "close_timestamps";
    var i = e + "reset_badging",
        l = e + "state",
        s = e + "switch_account",
        u = e + "typing",
        c = e + "unread_count",
        d = e + "update_message_list",
        m = "platform/plugins/connect/guest",
        p = e + "guest_upgrade_success",
        _ = e + "guest_upgrade_success_incognito",
        f = e + "navigate_to_welcome_page",
        g = "platform/plugins/connect/access_token";
    e = e + "start_re_engagement";
    var h = 124,
        y = 187,
        C = 24,
        b = 424,
        v = 288,
        S = 313,
        R = 219,
        L = 40,
        E = 36,
        k = 24,
        I = 18,
        T = 708,
        D = 540,
        x = 244,
        $ = 202,
        P = 509,
        N = 430,
        M = 6,
        w = 0,
        A = 1,
        F = -1,
        O = "messaging_plugin",
        B = 8634e4,
        W = "#8A8D91",
        q = "entrypoint:customer_chat_plugin",
        U = 0,
        V = 1,
        H = 2,
        G = 3,
        z = "new_message_update",
        j = "initial_fetch",
        K = 5e3,
        Q = "https://www.facebook.com/business/help/1661027437357021";
    a.MQTT = n, a.MQTTGatewayConnectionState = r, a.LOGIN_CHECK_INTERVAL = o, a.CLOSE_TIMESTAMPS = t, a.RESET_BADGING = i, a.STATE_UPDATE = l, a.SWITCH_ACCOUNT = s, a.TYPING_UPDATE = u, a.UNREAD_COUNT_UPDATE = c, a.UPDATE_MESSAGE_LIST = d, a.GUEST_MODE_CONNECT = m, a.GUEST_UPGRADE_SUCCESS = p, a.GUEST_UPGRADE_SUCCESS_INCOGNITO = _, a.NAVIGATE_TO_WELCOME_PAGE = f, a.ACCESS_TOKEN_LOGIN = g, a.START_RE_ENGAGEMENT = e, a.PROMPT_FALLBACK_HEIGHT = h, a.PROMPT_REDESIGN_FALLBACK_HEIGHT = y, a.PROMPT_CONTAINER_PADDING_HEIGHT = C, a.WELCOME_PAGE_GUEST_FALLBACK_HEIGHT = b, a.WELCOME_PAGE_NO_GUEST_FALLBACK_HEIGHT = v, a.WELCOME_PAGE_GUEST_FALLBACK_HEIGHT_WITH_COMPACT = S, a.WELCOME_PAGE_NO_GUEST_FALLBACK_HEIGHT_WITH_COMPACT = R, a.WELCOME_PAGE_ATTRIBUTION_OFFEST_HEIGHT = L, a.WELCOME_PAGE_ATTRIBUTION_OFFSET_HEIGHT_WITH_COMPACT = E, a.MAIN_IFRAME_PADDING_HEIGHT = k, a.MAIN_IFRAME_PADDING_HEIGHT_WITH_COMPACT = I, a.THREAD_PAGE_HEIGHT = T, a.THREAD_PAGE_HEIGHT_COMPACT = D, a.RE_ENGAGEMENT_COLLAPSED_DIALOG_HEIGHT = x, a.RE_ENGAGEMENT_COLLAPSED_DIALOG_HEIGHT_COMPACT = $, a.RE_ENGAGEMENT_EXPANDED_DIALOG_HEIGHT = P, a.RE_ENGAGEMENT_EXPANDED_DIALOG_HEIGHT_COMPACT = N, a.GREETING_TEXT_BOTTOM_SPACING_OFFEST = M, a.LOGGED_IN_CHAT_MODE = w, a.GUEST_CHAT_MODE = A, a.INVALID_CHAT_MODE = F, a.MESSENGING_PLUGIN = O, a.GUEST_SESSION_STORAGE_VALIDITY_MS = B, a.GUEST_SEND_BUTTON_COLOR_EMPTY_INPUT = W, a.LIVE_CHAT_ENTRYPOINT_ATTRIBUTION_TAG = q, a.ITP_CONSISTENCY_UNKNOWN_LOGGED_OUT = U, a.ITP_CONSISTENCY_CONSISTENT_LOGGED_IN = V, a.ITP_CONSISTENCY_INCONSISTENT = H, a.ITP_CONSISTENCY_CONSISTENT_NO_ITP = G, a.NEW_MESSAGE_UPDATE = z, a.INITIAL_FETCH = j, a.PLUGIN_FADE_DELAY = K, a.HELP_DEX_LINK = Q
}, 66)