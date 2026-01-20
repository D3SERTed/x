__d("maybeSendMessageToIGVR", ["InstagramUserAgent", "SecurePostMessage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "https://www.instagram.com";

    function s(t) {
        r("InstagramUserAgent").is_igvr && o("SecurePostMessage").sendMessageToSpecificOrigin(window, JSON.stringify(t), e)
    }
    l.default = s
}), 98)