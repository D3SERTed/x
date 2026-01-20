__d("igGetMissingFieldHandlers", ["CurrentUser", "igMapTypenameToRelayID", "relay-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            handle: function(t, n, a) {
                if ((n == null ? void 0 : n.getType()) === o("relay-runtime").ROOT_TYPE && t.name === "fetch__XDTMediaDict" && Object.prototype.hasOwnProperty.call(a, "id")) return r("igMapTypenameToRelayID")("XDTMediaDict", a.id, null)
            },
            kind: "linked"
        },
        s = {
            handle: function(t, n, a) {
                if ((n == null ? void 0 : n.getType()) === o("relay-runtime").ROOT_TYPE && t.name === "fetch__XDTUserDict" && Object.prototype.hasOwnProperty.call(a, "id")) return r("igMapTypenameToRelayID")("XDTUserDict", a.id, null)
            },
            kind: "linked"
        },
        u = {
            handle: function(t, n, a) {
                var e, i = (e = n == null ? void 0 : n.getType()) != null ? e : "",
                    l = new Set([o("relay-runtime").ROOT_TYPE, "SlideThread"]);
                if (l.has(i) && t.name === "get_slide_thread" && Object.prototype.hasOwnProperty.call(a, "thread_fbid")) return r("igMapTypenameToRelayID")("SlideThread", a.thread_fbid, null)
            },
            kind: "linked"
        },
        c = {
            handle: function(t, n, a) {
                var e, i = (e = n == null ? void 0 : n.getType()) != null ? e : "",
                    l = new Set([o("relay-runtime").ROOT_TYPE, "SlideMessage"]);
                if (l.has(i) && t.name === "get_slide_message" && Object.prototype.hasOwnProperty.call(a, "message_id")) return r("igMapTypenameToRelayID")("SlideMessage", a.message_id, null)
            },
            kind: "linked"
        },
        d = {
            handle: function(t, n, a) {
                var e, i = (e = n == null ? void 0 : n.getType()) != null ? e : "",
                    l = new Set([o("relay-runtime").ROOT_TYPE, "SlideMessage"]);
                if (l.has(i) && t.name === "fetch__SlideMessage" && Object.prototype.hasOwnProperty.call(a, "id")) return r("igMapTypenameToRelayID")("SlideMessage", a.id, null)
            },
            kind: "linked"
        },
        m = {
            handle: function(t, n) {
                var e, a = (e = n == null ? void 0 : n.getType()) != null ? e : "",
                    i = new Set([o("relay-runtime").ROOT_TYPE, "SlideMailbox"]),
                    l = new Set(["fetch__SlideMailbox", "get_slide_mailbox_for_iris_subscription", "get_slide_mailbox"]);
                if (i.has(a) && l.has(t.name)) {
                    var s = r("CurrentUser").getEIMU();
                    return r("igMapTypenameToRelayID")("SlideMailbox", s, null)
                }
            },
            kind: "linked"
        },
        p = {
            handle: function(t, n) {
                var e, r = (e = n == null ? void 0 : n.getType()) != null ? e : "",
                    o = new Set(["SlideMessage"]);
                if (o.has(r) && t.name === "client__timestamp_ms") return null;
                if (o.has(r) && t.name === "client__send_status") return "UNKNOWN"
            },
            kind: "scalar"
        };

    function _() {
        return [e, s, u, c, m, d, p]
    }
    l.default = _
}), 98)