__d("PolarisIPViolationChallengeConstants", ["fbt", "PolarisExternalLink.react", "PolarisReportConstants", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisReportConstants").InstagramTrademarkGuidelinesUrl,
            children: s._( /*BTDS*/ "trademark")
        }),
        d = u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisReportConstants").InstagramCopyrightGuidelinesUrl,
            children: s._( /*BTDS*/ "copyright")
        }),
        m = u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisReportConstants").InstagramIntellectualPropertyGuideUrl,
            children: s._( /*BTDS*/ "Intellectual Property Guidelines")
        }),
        p = s._( /*BTDS*/ "You can only post content to Instagram if it doesn't violate the intellectual property rights of another party, including {copyright}. The best way to ensure your content doesn't violate copyright law is to only post content you've created yourself. Your use of someone else's content may still be infringing their copyright, even if you:", [s._param("copyright", d)]),
        _ = s._( /*BTDS*/ "You can only post content to Instagram if it doesn't violate the intellectual property rights of another party, including {trademarks}. Generally, trademark infringement occurs when:", [s._param("trademarks", c)]),
        f = {
            copyright: p,
            nonus_copyright: p,
            trademark: _
        },
        g = 5,
        h = s._( /*BTDS*/ "this form."),
        y = s._( /*BTDS*/ "We removed this content because a third party reported that it infringes their intellectual property rights."),
        C = s._( /*BTDS*/ "We removed the following content for going against the Instagram Terms of Use {Terms of Use}", [s._param("Terms of Use", m)]),
        b = s._( /*BTDS*/ "You have 180 days left to request a review"),
        v = s._( /*BTDS*/ "Information for people in the EU"),
        S = s._( /*BTDS*/ "Other options you have"),
        R = [s._( /*BTDS*/ "You may be able to challenge our decision in court."), s._( /*BTDS*/ "You may be able to refer our decision to a certified dispute settlement body")],
        L = s._( /*BTDS*/ "In addition to the option to ask us for a review, EU citizens also have other rights."),
        E = s._( /*BTDS*/ "Open the report numbers below to learn more about why this content was reported and what content was removed."),
        k = s._( /*BTDS*/ "What was removed"),
        I = s._( /*BTDS*/ "Why you were reported"),
        T = s._( /*BTDS*/ "Show More Removed Content"),
        D = s._( /*BTDS*/ "Show less removed content"),
        x = s._( /*BTDS*/ "Show or hide additional media previews"),
        $ = s._( /*BTDS*/ "report warning icon"),
        P = s._( /*BTDS*/ "Show IP Violation Reports"),
        N = s._( /*BTDS*/ "Submit"),
        M = s._( /*BTDS*/ "Appeal"),
        w = s._( /*BTDS*/ "I understand and wish to continue"),
        A = s._( /*BTDS*/ "Your full name"),
        F = s._( /*BTDS*/ "Your email"),
        O = s._( /*BTDS*/ "Your mailing address"),
        B = s._( /*BTDS*/ "Your phone number"),
        W = s._( /*BTDS*/ "Tell us why"),
        q = s._( /*BTDS*/ "Your electronic signature"),
        U = s._( /*BTDS*/ "Please confirm the content you wish to appeal"),
        V = s._( /*BTDS*/ "Why was my content removed?"),
        H = s._( /*BTDS*/ "What is the DMCA, and how does it affect me?"),
        G = s._( /*BTDS*/ "How does the DMCA counter-notification process work?"),
        z = s._( /*BTDS*/ "How do I know whether I should file a counter-notification?"),
        j = s._( /*BTDS*/ "Instagram respects the copyrights of others, and we prohibit users from uploading, posting or otherwise transmitting on Instagram any materials that infringe another party's copyrights."),
        K = s._( /*BTDS*/ "Instagram complies with the notice and takedown procedures defined in section 512(c) of the DigitalMillennium Copyright Act (\"DMCA\"). While Instagram does not tolerate copyright infringement,we also do not tolerate false claims of infringement. If your content was removed under the notice andcounter-notice procedures of the DMCA, and you believe it was removed as a result of mistake ormisidentification, you are able to file a DMCA counter-notification."),
        Q = s._( /*BTDS*/ "Upon submission of an effective DMCA counter-notification, we will promptly forward it to thereporting party. If the reporting party does not notify us that they have filed an actionseeking a court order to restrain you from engaging in infringing activity on Instagramrelated to the material in question within 10-14 business days,we will promptly restore eligible content under the DMCA.In rare instances, we may not be able to restore content due to technical limitations. In that event,we'll send you an update letting you know you may repost the content to the site at your discretionAn effective DMCA counter-notification must contain your name, address andtelephone number, among other information, and the party who reported your content can usethat information to assist them in filing an action against you in court. This means that Instagramis required to pass the contact information you provide in the counter-notification to the reporting party.Restored content will not be counted against you if your account is ever reviewedfor potentially violating our policies about repeat infringment."),
        X = s._( /*BTDS*/ "If you are uncertain whether you should file a DMCA counter-notification, we recommend that you seekthe advice of an attorney, ideally one who specializes in intellectual property law. There maybe adverse legal consequences if you submit a false DMCA counter-notification or submit one in bad faith.If you file a false counter-notification, you could be liable for damages and attorney's fees undersection 512(f) of the DMCA, among other things."),
        Y = s._( /*BTDS*/ "If you believe this content shouldn't have been removed, you can contact the complaining party directly to resolve your issue."),
        J = s._( /*BTDS*/ "A third party reported that your content infringes their copyright."),
        Z = s._( /*BTDS*/ "A third party reported that your content infringes their trademark."),
        ee = {
            copyright: J,
            nonus_copyright: J,
            trademark: Z
        };
    l.REPORT_TYPE_TO_GUIDELINES_TEXT = f, l.IP_VIOLATION_PAGE_LIST_VIEW_LIMIT = g, l.APPEAL = h, l.REMOVAL_PAGE_BODY = y, l.REMOVAL_PAGE_BODY_HEADLINE_DSA = C, l.DAYS_LEFT_TO_APPEAL = b, l.EU_RIGHTS_HEADER_TEXT = v, l.EU_RIGHTS_LIST_HEADER_TEXT = S, l.EU_RIGHTS_LIST_TEXT_ARRAY = R, l.EU_RIGHTS_SUBHEADER_TEXT = L, l.MULTI_REPORT_CALL_TO_ACTION_TEXT = E, l.WHAT_WAS_REMOVED_TEXT = k, l.WHY_REPORTED_TEXT = I, l.SHOW_MORE_CONTENT = T, l.SHOW_LESS_CONTENT = D, l.SHOW_MORE_MEDIA_PREVIEWS_ALT_TEXT = x, l.REPORT_WARNING_ICON_ALT_TEXT = $, l.SHOW_IP_REPORTS_ALT_TEXT = P, l.SUBMIT_APPEAL_BUTTON = N, l.APPEAL_PAGE_TITLE = M, l.FIRST_CHECKBOX_TEXT = w, l.FULLNAME_INPUT_PLACEHOLDER = A, l.EMAIL_INPUT_PLACEHOLDER = F, l.ADDRESS_INPUT_PLACEHOLDER = O, l.PHONE_NUMBER_INPUT_PLACEHOLDER = B, l.APPEAL_REASON_INPUT_PLACEHOLDER = W, l.SIGNATURE_INPUT_PLACEHOLDER = q, l.CONFIRM_CONTENT_TEXT = U, l.DMCA_QUESTION_ONE = V, l.DMCA_QUESTION_TWO = H, l.DMCA_QUESTION_THREE = G, l.DMCA_QUESTION_FOUR = z, l.DMCA_GUIDELINE_ONE = j, l.DMCA_GUIDELINE_TWO = K, l.DMCA_GUIDELINE_THREE = Q, l.DMCA_GUIDELINE_FOUR = X, l.APPEAL_FORM_TEXT = Y, l.REPORT_TYPE_TO_APPEAL_FORM_MISSING_INFO_TEXT = ee
}), 226)