__d("PolarisAPIExtractTwoFactorChallengeIfPresent", ["PolarisInstajax"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e instanceof o("PolarisInstajax").AjaxError && e.statusCode === 400 ? s(e.responseText || "") : null
    }

    function s(e) {
        var t;
        try {
            t = JSON.parse(e)
        } catch (e) {}
        if (typeof t == "object" && t.two_factor_required) {
            var n = {
                eligibleForMultipleTotp: t.two_factor_info.eligible_for_multiple_totp,
                encryptedContext: "",
                identifier: t.two_factor_info.two_factor_identifier,
                isInSowaExperience: t.two_factor_info.is_in_sowa_experience,
                lastFourDigits: t.two_factor_info.obfuscated_phone_number,
                maskedPhoneNumber: t.two_factor_info.obfuscated_phone_number_2,
                showTrustedDevice: t.two_factor_info.show_trusted_device_option,
                smsTwoFactorOn: t.two_factor_info.sms_two_factor_on,
                totpTwoFactorOn: t.two_factor_info.totp_two_factor_on,
                username: t.two_factor_info.username
            };
            return "encrypted_context" in t.two_factor_info && (n.encryptedContext = t.two_factor_info.encrypted_context), n
        }
        return null
    }
    l.extractTwoFactorChallengeIfPresent = e, l.parseTwoFactorResponse = s
}), 98)