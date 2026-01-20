__d("PolarisPhoneCommonStrings", ["fbt", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Add phone number"),
        d = s._( /*BTDS*/ "You may receive SMS updates from Instagram and can opt out at anytime."),
        m = s._( /*BTDS*/ "Phone number"),
        p = s._( /*BTDS*/ "Adding your number will help you log in more easily, recover your account, and find people to follow."),
        _ = s._( /*BTDS*/ "Change it"),
        f = s._( /*BTDS*/ "Didn't enter the right phone number?"),
        g = s._( /*BTDS*/ "Done"),
        h = s._( /*BTDS*/ "Enter confirmation code"),
        y = s._( /*BTDS*/ "Confirmation Code");

    function C(e) {
        return s._( /*BTDS*/ "Enter the confirmation code we sent to {phoneNumber}.", [s._param("phoneNumber", e)])
    }

    function b(e) {
        return s._( /*BTDS*/ "If you didn't get it, we can {resendCode}.", [s._param("resendCode", e)])
    }
    l.ADD_PHONE_NUMBER_LABEL = c, l.PHONE_NUMBER_CAPTION = d, l.PHONE_NUMBER_LABEL = m, l.PHONE_NUMBER_VALUE_PROP = p, l.CONFIRMATION_CODE_CHANGE_CODE = _, l.CONFIRMATION_CODE_CHANGE_CODE_QUESTION = f, l.CONFIRMATION_CODE_DONE = g, l.ENTER_CONFIRMATION_CODE_LABEL = h, l.CONFIRMATION_CODE_TITLE = y, l.confirmationCodeBodyText = C, l.confirmationCodeResendCode = b
}), 226)