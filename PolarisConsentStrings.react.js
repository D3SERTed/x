__d("PolarisConsentStrings.react", ["fbt", "IGDSText.react", "PolarisConfig", "PolarisExternalLink.react", "PolarisExternalRoutes", "PolarisFastLink.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Review and Agree"),
        d = s._( /*BTDS*/ "Ask a Parent\/Guardian"),
        m = s._( /*BTDS*/ "Read the Full Terms of Use"),
        p = s._( /*BTDS*/ "Read the Full Privacy Policy");

    function _(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.linkClassName,
            a;
        if (t[0] !== n) {
            var i;
            t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = ["noopener", "noreferrer"], t[2] = i) : i = t[2];
            var l;
            t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = s._( /*BTDS*/ "Full Terms"), t[3] = l) : l = t[3];
            var c;
            t[4] === Symbol.for("react.memo_cache_sentinel") ? (c = ["noopener", "noreferrer"], t[4] = c) : c = t[4];
            var d;
            t[5] === Symbol.for("react.memo_cache_sentinel") ? (d = s._( /*BTDS*/ "Privacy Policy"), t[5] = d) : d = t[5], a = s._( /*BTDS*/ "Read the {full_terms} and {privacy_policy}", [s._param("full_terms", u.jsx(r("PolarisFastLink.react"), {
                className: n,
                href: o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH,
                rel: i,
                target: "_blank",
                children: l
            })), s._param("privacy_policy", u.jsx(r("PolarisFastLink.react"), {
                className: n,
                href: o("PolarisExternalRoutes").INSTAGRAM_PRIVACY_POLICY_PATH,
                rel: c,
                target: "_blank",
                children: d
            }))]), t[0] = n, t[1] = a
        } else a = t[1];
        return a
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.ageAnchorLink,
            a = e.linkClassName,
            i = e.otherOptionsClick,
            l;
        if (t[0] !== n || t[1] !== a || t[2] !== i) {
            var c;
            t[4] === Symbol.for("react.memo_cache_sentinel") ? (c = s._( /*BTDS*/ "age"), t[4] = c) : c = t[4];
            var d;
            t[5] !== n || t[6] !== a ? (d = u.jsx(r("PolarisFastLink.react"), {
                className: a,
                href: n,
                children: c
            }), t[5] = n, t[6] = a, t[7] = d) : d = t[7];
            var m;
            t[8] === Symbol.for("react.memo_cache_sentinel") ? (m = s._( /*BTDS*/ "other options"), t[8] = m) : m = t[8];
            var p;
            t[9] !== a || t[10] !== i ? (p = u.jsx("span", {
                className: a,
                onClick: i,
                onKeyUp: i,
                role: "link",
                tabIndex: -1,
                children: m
            }), t[9] = a, t[10] = i, t[11] = p) : p = t[11], l = s._( /*BTDS*/ "Select your {age} to continue. See {other options}", [s._param("age", d), s._param("other options", p)]), t[0] = n, t[1] = a, t[2] = i, t[3] = l
        } else l = t[3];
        return l
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.linkClassName,
            r = e.otherOptionsClick,
            a;
        if (t[0] !== n || t[1] !== r) {
            var i;
            t[3] === Symbol.for("react.memo_cache_sentinel") ? (i = s._( /*BTDS*/ "other options"), t[3] = i) : i = t[3], a = s._( /*BTDS*/ "See {other options}", [s._param("other options", u.jsx("span", {
                className: n,
                onClick: r,
                onKeyUp: r,
                role: "link",
                tabIndex: -1,
                children: i
            }))]), t[0] = n, t[1] = r, t[2] = a
        } else a = t[2];
        return a
    }
    var h = s._( /*BTDS*/ "Options in Help Center"),
        y = s._( /*BTDS*/ "Confirm Age"),
        C = s._( /*BTDS*/ "Please confirm that you are younger than 13 years old."),
        b = s._( /*BTDS*/ "Leave Without Reviewing?"),
        v = s._( /*BTDS*/ "You need to finish reviewing these data settings to continue using Instagram. Are you sure you want to leave?"),
        S = s._( /*BTDS*/ "You need to complete your age information to use Instagram."),
        R = s._( /*BTDS*/ "Leave"),
        L = s._( /*BTDS*/ "Keep Reviewing"),
        E = s._( /*BTDS*/ "Go back"),
        k = s._( /*BTDS*/ "Confirm"),
        I = s._( /*BTDS*/ "Cancel"),
        T = s._( /*BTDS*/ "Confirm Age");

    function D(e) {
        return s._( /*BTDS*/ "Are you {age} years old?", [s._param("age", e)])
    }
    var x = s._( /*BTDS*/ "Confirm"),
        $ = s._( /*BTDS*/ "Cancel"),
        P = s._( /*BTDS*/ "18 or older"),
        N = s._( /*BTDS*/ "Under 18"),
        M = s._( /*BTDS*/ "Between 13 and 18"),
        w = s._( /*BTDS*/ "Under 13"),
        A = s._( /*BTDS*/ "Ask for approval"),
        F = s._( /*BTDS*/ "Skip"),
        O = s._( /*BTDS*/ "Send"),
        B = s._( /*BTDS*/ "Thank you! You're all set."),
        W = s._( /*BTDS*/ "Sent. You're Finished!"),
        q = s._( /*BTDS*/ "Email is invalid"),
        U = s._( /*BTDS*/ "Please enter a valid email address."),
        V = s._( /*BTDS*/ "OK"),
        H = s._( /*BTDS*/ "Download your data"),
        G = s._( /*BTDS*/ "Get a copy of your information"),
        z = s._( /*BTDS*/ "We'll email you a link to a file with your information. You can receive it in HTML, which may be easier to view, or JSON, which may be easier to import to another service."),
        j = s._( /*BTDS*/ "This may take more than 48 hours due to the high number of requests we\u2019re receiving."),
        K = s._( /*BTDS*/ "Information format"),
        Q = s._( /*BTDS*/ "Request download");

    function X(e) {
        return s._( /*BTDS*/ "Enter your Instagram password for {username}", [s._param("username", e)])
    }
    var Y = s._( /*BTDS*/ "Forgot your password?"),
        J = s._( /*BTDS*/ "Get help"),
        Z = s._( /*BTDS*/ "Next"),
        ee = s._( /*BTDS*/ "Log in again"),
        te = s._( /*BTDS*/ "Go to Feed"),
        ne = s._( /*BTDS*/ "Download requested"),
        re = s._( /*BTDS*/ "Due to the high number of requests we\u2019re receiving, it may take more than 48 hours to collect and send this email to you. Remember to check your spam inbox if you don\u2019t see it.");

    function oe(e) {
        return s._( /*BTDS*/ "We've started creating a file of your information and will email a link to {email address} once it's ready. It may take up to 48 hours to collect this information and send it to you.", [s._param("email address", e)])
    }

    function ae(e) {
        return s._( /*BTDS*/ "We've started creating a file of your information and will email a link to {email address} once it's ready. It may take up to 14 days to collect this information and send it to you.", [s._param("email address", e)])
    }

    function ie(e) {
        return s._( /*BTDS*/ "We've started creating a file of your information and will email a link to {email address} once it's ready. It may take up to 30 days to collect this information and send it to you.", [s._param("email address", e)])
    }
    var le = s._( /*BTDS*/ "Your Instagram Data"),
        se = s._( /*BTDS*/ "Your Instagram information");

    function ue(e) {
        return s._( /*BTDS*/ "Here is the file you requested with the photos, comments, profile information and other data you've shared on Instagram as {username}.", [s._param("username", e)])
    }

    function ce(e) {
        return s._( /*BTDS*/ "Here is the file you requested with the information about your account {username}.", [s._param("username", e)])
    }
    var de = s._( /*BTDS*/ "This link will only work for the next four days. Because it may contain personal information, be sure to keep the link private and only download the archive to your own computer."),
        me = s._( /*BTDS*/ "This link will only work for 4 days after we send it. Because it may contain personal information, be sure to keep the link private and only download the file to your own computer."),
        pe = s._( /*BTDS*/ "This link will only work for 7 days after we send it. Because it may contain personal information, be sure to keep the link private and only download the file to your own computer."),
        _e = s._( /*BTDS*/ "This link will only work for 14 days after we send it. Because it may contain personal information, be sure to keep the link private and only download the file to your own computer."),
        fe = s._( /*BTDS*/ "If you requested your information in an HTML format, you'll be able to navigate your files more easily by opening the index.html file first."),
        ge = s._( /*BTDS*/ "Download information");

    function he(e) {
        return s._( /*BTDS*/ "Download information - part {number}", [s._param("number", e)])
    }
    var ye = s._( /*BTDS*/ "Your Files Have Expired");

    function Ce(e) {
        return s._( /*BTDS*/ "The link we sent to {email address} only works for four days. You can request another copy of your data.", [s._param("email address", e)])
    }

    function be(e) {
        return s._( /*BTDS*/ "The link we sent to {email address} only works for seven days. You can request another copy of your data.", [s._param("email address", e)])
    }

    function ve(e) {
        return s._( /*BTDS*/ "The link we sent to {email address} only works for fourteen days. You can request another copy of your data.", [s._param("email address", e)])
    }
    var Se = s._( /*BTDS*/ "No File Available");

    function Re(e) {
        return s._( /*BTDS*/ "There are no files available for {username}.", [s._param("username", e)])
    }
    var Le = s._( /*BTDS*/ "Log in to get your file"),
        Ee = s._( /*BTDS*/ "Please log in again to get your file of the things you've shared on Instagram."),
        ke = s._( /*BTDS*/ "Underage Account"),
        Ie = s._( /*BTDS*/ "Age"),
        Te = s._( /*BTDS*/ "Problem Creating Your Account"),
        De = s._( /*BTDS*/ "You can't sign up for Instagram based on the information you provided."),
        xe = s._( /*BTDS*/ "OK"),
        $e = s._( /*BTDS*/ "You're all set!");

    function Pe(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.linkClassName,
            a;
        if (t[0] !== n) {
            var i;
            t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = ["noopener", "noreferrer"], t[2] = i) : i = t[2];
            var l;
            t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = s._( /*BTDS*/ "Privacy Policy"), t[3] = l) : l = t[3];
            var c;
            t[4] === Symbol.for("react.memo_cache_sentinel") ? (c = ["noopener", "noreferrer"], t[4] = c) : c = t[4];
            var d;
            t[5] === Symbol.for("react.memo_cache_sentinel") ? (d = s._( /*BTDS*/ "Terms"), t[5] = d) : d = t[5], a = s._( /*BTDS*/ "Thank you for reviewing our updated {privacy_policy} and agreeing to our new {terms_of_service}.", [s._param("privacy_policy", u.jsx(r("PolarisFastLink.react"), {
                className: n,
                href: o("PolarisExternalRoutes").INSTAGRAM_PRIVACY_POLICY_PATH,
                rel: i,
                target: "_blank",
                children: l
            })), s._param("terms_of_service", u.jsx(r("PolarisFastLink.react"), {
                className: n,
                href: o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH,
                rel: c,
                target: "_blank",
                children: d
            }))]), t[0] = n, t[1] = a
        } else a = t[1];
        return a
    }
    var Ne = s._( /*BTDS*/ "Open Instagram");

    function Me(e, t) {
        return t === void 0 && (t = "semibold"), u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH,
            target: "_self",
            children: u.jsx(r("IGDSText.react"), {
                color: e,
                size: "footnote",
                weight: t,
                zeroMargin: !0,
                children: s._( /*BTDS*/ "Terms of Use")
            })
        })
    }
    Me.displayName = Me.name + " [from " + i.id + "]";

    function we(e, t) {
        return t === void 0 && (t = "semibold"), u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisExternalRoutes").INSTAGRAM_PRIVACY_POLICY_PATH,
            target: "_blank",
            children: u.jsx(r("IGDSText.react"), {
                color: e,
                size: "footnote",
                weight: t,
                zeroMargin: !0,
                children: s._( /*BTDS*/ "Privacy Policy")
            })
        })
    }
    we.displayName = we.name + " [from " + i.id + "]";
    var Ae = s._( /*BTDS*/ "By continuing, you agree to Instagram's {Terms of Use} and {Privacy Policy}.", [s._param("Terms of Use", Me(o("PolarisConfig").isMsiteLoggedOutUserFromServer() ? "secondaryText" : "primaryText")), s._param("Privacy Policy", we(o("PolarisConfig").isMsiteLoggedOutUserFromServer() ? "secondaryText" : "primaryText"))]);

    function Fe(e, t) {
        return t === void 0 && (t = "semibold"), s._( /*BTDS*/ "By continuing, you agree to Instagram's {Terms of Use} and {Privacy Policy}.", [s._param("Terms of Use", Me(e, t)), s._param("Privacy Policy", we(e, t))])
    }
    l.MODAL_HEADER = c, l.PARENTAL_CONSENT_MODAL_HEADER = d, l.TERMS_LINK_TEXT = m, l.PRIVACY_POLICY_LINK_TEXT = p, l.RowTermsPrivacyPolicyLinkTextFixed = _, l.SelectYourAgeFooter = f, l.OtherOptionsFooter = g, l.OPEN_HELP_CENTER_TITLE = h, l.UNDER_13_CONFIRM_HEADER = y, l.UNDER_13_CONFIRM_TEXT = C, l.CLOSE_CONFIRM_TITLE = b, l.CLOSE_CONFIRM_BODY = v, l.CLOSE_CONFIRM_BODY_NEW_USER = S, l.CLOSE_CONFIRM_LEAVE = R, l.CLOSE_CONFIRM_KEEP_REVIEWING = L, l.CLOSE_CONFIRM_GO_BACK = E, l.DOB_CONFIRM_BUTTON_TEXT = k, l.DOB_CANCEL_BUTTON_TEXT = I, l.DOB_CONFIRM_AGE = T, l.dobConfirmAgeText = D, l.DOB_CONFIRM_AGE_BUTTON_TEXT = x, l.DOB_CANCEL_AGE_BUTTON_TEXT = $, l.DOB_ABOVE_18_RADIO_OPTION = P, l.DOB_UNDER_18_RADIO_OPTION = N, l.DOB_13_18_RADIO_OPTION = M, l.DOB_UNDER_13_RADIO_OPTION = w, l.GET_APPROVAL_BUTTON_SHORT_TEXT = A, l.SKIP_PARENTAL_CONSENT_BUTTON_TEXT = F, l.PARENTAL_CONSENT_SEND_BUTTON_TEXT = O, l.CONSENTS_FINISHED_TEXT = B, l.EMAIL_SENT_CONSENTS_FINISHED_TEXT = W, l.INVALID_EMAIL_TEXT = q, l.PLEASE_ENTER_VALID_EMAIL_TEXT = U, l.CONSENT_FINISHED_SCREEN_BUTTON_TEXT = V, l.DOWNLOAD_YOUR_DATA_REQUEST_PAGE_TITLE = H, l.DOWNLOAD_YOUR_DATA_REQUEST_HEADER_V2 = G, l.DOWNLOAD_YOUR_DATA_REQUEST_BODY_V2 = z, l.DOWNLOAD_YOUR_DATA_REQUEST_DISCLAIMER = j, l.DOWNLOAD_YOUR_DATA_INFORMATION_FORMAT = K, l.DOWNLOAD_YOUR_DATA_REQUEST_DOWNLOAD_BUTTON = Q, l.downloadYourDataRequestPasswordEntry = X, l.FORGET_PASSWORD = Y, l.PASSWORD_GET_HELP = J, l.DOWNLOAD_YOUR_DATA_REQUEST_NEXT_BUTTON = Z, l.DOWNLOAD_YOUR_DATA_LOG_IN_AGAIN_BUTTON = ee, l.GO_TO_FEED = te, l.DOWNLOAD_YOUR_DATA_EMAIL_SENT_HEADER = ne, l.DOWNLOAD_YOUR_DATA_SUCCESS_FORM_DISCLAIMER = re, l.downloadYourDataRequestSentTextAlt = oe, l.downloadYourDataRequestSentTextAlt14Days = ae, l.downloadYourDataRequestSentTextAlt30Days = ie, l.DOWNLOAD_YOUR_DATA_COMPLETE_HEADER = le, l.DOWNLOAD_YOUR_DATA_COMPLETE_HEADER_ALT = se, l.downloadYourDataCompleteFirstBody = ue, l.downloadYourDataCompleteFirstBodyAlt = ce, l.DOWNLOAD_YOUR_DATA_COMPLETE_SECOND_BODY = de, l.DOWNLOAD_YOUR_DATA_COMPLETE_SECOND_BODY_ALT = me, l.DOWNLOAD_YOUR_DATA_COMPLETE_SECOND_BODY_ALT_TEMP_WEEK_EXPIRY = pe, l.DOWNLOAD_YOUR_DATA_COMPLETE_SECOND_BODY_ALT_TEMP_TWO_WEEK_EXPIRY = _e, l.DOWNLOAD_YOUR_DATA_COMPLETE_THIRD_BODY_ALT = fe, l.DOWNLOAD_YOUR_DATA_COMPLETE_BUTTON_ALT = ge, l.downloadYourDataMultiplePartsAlt = he, l.DOWNLOAD_YOUR_DATA_LINK_EXPIRED_HEADER = ye, l.downloadYourDataLinkExpiredBody = Ce, l.downloadYourDataLinkExpiredBodyTempWeekExpiry = be, l.downloadYourDataLinkExpiredBodyTempTwoWeekExpiry = ve, l.DOWNLOAD_YOUR_DATA_NO_AVAILABLE_FILES_HEADER = Se, l.downloadYourDataNoAvailableDownloadBody = Re, l.DOWNLOAD_YOUR_DATA_LOG_IN_AGAIN_HEADER = Le, l.DOWNLOAD_YOUR_DATA_LOG_IN_AGAIN_BODY = Ee, l.BLOCK_UNDER_13_TITLE = ke, l.NEW_USER_DOB_HEADER = Ie, l.NEW_USER_UNDER_13_TITLE = Te, l.NEW_USER_UNDER_13_BODY = De, l.NEW_USER_UNDER_13_CONFIRMATION = xe, l.NOTIFICATION_DONE_HEADLINE = $e, l.NotificationDoneBodyWithLinks = Pe, l.NOTIFICATION_DONE_BUTTON_TEXT = Ne, l.INSTAGRAM_TERMS_OF_USE_AND_PRIVACY_POLICY_TEXT = Ae, l.instagramTermsOfUseAndPrivacyPolicyText = Fe
}), 226)