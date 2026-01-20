__d("PolarisPasswordEncryptionLogger", ["FBLogger", "InstagramClientPasswordEncryptionEncryptAttemptFalcoEvent", "InstagramClientPasswordEncryptionEncryptSuccessFalcoEvent", "InstagramClientPasswordEncryptionFormattedFallbackFalcoEvent", "InstagramClientPasswordEncryptionPayloadSentFalcoEvent", "InstagramODS", "InstagramWebPasswordEncryptionErrorFalcoEvent", "PolarisEncryptionKeysStore", "PolarisFBBrowserPasswordFormatter", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        t === void 0 && (t = "prod"), r("InstagramODS").incr("web.password_encrypt.failure"), r("InstagramWebPasswordEncryptionErrorFalcoEvent").log(function() {
            return {
                error_message: e.message,
                error_stack: e.stack,
                frontend_env: t
            }
        }), r("FBLogger")("ig_web").catching(e)
    }

    function s(e, t) {
        r("InstagramODS").incr("web.password_encrypt.attempt"), r("InstagramClientPasswordEncryptionEncryptAttemptFalcoEvent").log(function() {
            return {
                encrypt_instance_uuid: e,
                encrypt_request_uuid: t,
                key: o("PolarisEncryptionKeysStore").getPublicKey(),
                key_id: o("PolarisEncryptionKeysStore").getKeyId(),
                tag: o("PolarisFBBrowserPasswordFormatter").PWD_ENC_TAG_BROWSER,
                version: o("PolarisEncryptionKeysStore").getVersion()
            }
        })
    }

    function u(e, t) {
        r("InstagramODS").incr("web.password_encrypt.success"), r("InstagramClientPasswordEncryptionEncryptSuccessFalcoEvent").log(function() {
            return {
                encrypt_instance_uuid: e,
                encrypt_request_uuid: t,
                key: o("PolarisEncryptionKeysStore").getPublicKey(),
                key_id: o("PolarisEncryptionKeysStore").getKeyId(),
                tag: o("PolarisFBBrowserPasswordFormatter").PWD_ENC_TAG_BROWSER,
                version: o("PolarisEncryptionKeysStore").getVersion()
            }
        })
    }

    function c(e, t) {
        r("InstagramClientPasswordEncryptionFormattedFallbackFalcoEvent").log(function() {
            return {
                encrypt_instance_uuid: e,
                encrypt_request_uuid: t,
                tag: o("PolarisFBBrowserPasswordFormatter").PWD_ENC_TAG_BROWSER,
                version: o("PolarisEncryptionKeysStore").getVersion()
            }
        })
    }

    function d(e, t, n, a) {
        r("InstagramClientPasswordEncryptionPayloadSentFalcoEvent").log(function() {
            var r, i;
            return {
                encrypt_request_uuid: n,
                has_encrypted_params: e,
                has_plaintext_params: t,
                referrer_uri: (r = o("polarisReferrerFormatter").sanitizeReferrer(window.location.href)) != null ? r : "",
                request_uri: (i = o("polarisReferrerFormatter").sanitizeReferrer(a)) != null ? i : "",
                tag: o("PolarisFBBrowserPasswordFormatter").PWD_ENC_TAG_BROWSER,
                version: o("PolarisEncryptionKeysStore").getVersion()
            }
        })
    }

    function m(e, t, n) {
        var r = !1,
            o = !1;
        if (t != null)
            for (var a = Object.keys(t); a.length;) {
                var i = a.shift();
                if (i.includes("enc_", 0) ? r = !0 : i.includes("password") && (o = !0), r && o) break
            }
        try {
            d(r, o, n.requestUUID, e)
        } catch (e) {}
    }
    l.logEncryptionFailure = e, l.logEncryptionAttempt = s, l.logEncryptionSuccess = u, l.logEncryptionFallback = c, l.logEncryptionPayloadSent = d, l.logEncryptedPayloadSend = m
}), 98)