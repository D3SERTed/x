__d("polarisIncomingCallReducer", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e() {
        return {
            acknowledged: !1,
            avatarUris: null,
            callerName: null,
            hasVideo: !1,
            igThreadId: null,
            serverInfoData: null,
            threadName: null
        }
    }

    function l(t, n) {
        return t === void 0 && (t = e()), n.type === "ACK_INCOMING_CALL" ? babelHelpers.extends({}, t, {
            acknowledged: !0
        }) : t
    }
    i.getInitialState = e, i.incomingCallReducer = l
}), 66)