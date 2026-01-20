__d("PolarisEscalationChallengeConstants", ["fbt", "PolarisExternalLink.react", "PolarisExternalRoutes", "PolarisReportConstants", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "https://who.int",
        d = u.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisReportConstants").InstagramCommunityGuidelinesUrl,
            children: s._( /*BTDS*/ "Community Standards")
        }),
        m = o("PolarisExternalRoutes").FACEBOOK_HELP_BASE_URL + "/publisher/221149188908254",
        p = u.jsx(r("PolarisExternalLink.react"), {
            href: m,
            children: s._( /*BTDS*/ "branded content policies")
        }),
        _ = {
            HIGH: 2,
            LOW: 0,
            MEDIUM: 1
        },
        f = {
            COMMENT: 1,
            MEDIA: 0
        },
        g = 15,
        h = {
            BRANDED_CONTENT: "branded content",
            BULLYING_OR_HARASSMENT: "bullying or harassment",
            CONTENT_MONETIZATION_POLICY: "content monetization policy",
            COORDINATING_HARM: "coordinating harm",
            GENERIC: "generic",
            HATESPEECH_OR_SYMBOLS: "hate speech or symbols",
            MISINFORMATION_AND_HARM: "misinformation and harm",
            NUDITY_OR_SEXUAL_ACTIVITY: "nudity or sexual activity",
            REGULATED_GOODS_COVID: "regulated goods covid",
            SALE_OF_ILLEGAL_OR_REGULATED_GOODS: "sale of illegal or regulated goods",
            SUICIDE_OR_SELFINJURY: "suicide or self-injury",
            VIOLENCE_AND_INCITEMENT: "violence and incitement",
            VIOLENCE_OR_DANGEROUS_ORGANIZATIONS: "violence or dangerous organizations",
            VOTER_SUPPRESSION: "voter suppression"
        },
        y = 5,
        C = s._( /*BTDS*/ "Your Account May Be Deleted"),
        b = s._( /*BTDS*/ "Your Account Is at Risk of Being Deleted"),
        v = s._( /*BTDS*/ "Some of your previous posts didn't follow our {Community Standards}. If you learn and follow our standards, you can prevent your account from being deleted.", [s._param("Community Standards", d)]),
        S = s._( /*BTDS*/ "Some of your previous posts didn't follow our {Community Standards}. Following our standards is the only way to prevent your account from being deleted, including your posts, archive, messages and followers.", [s._param("Community Standards", d)]),
        R = s._( /*BTDS*/ "See Resources"),
        L = s._( /*BTDS*/ "Let us know."),
        E = s._( /*BTDS*/ "Think we made a mistake?"),
        k = s._( /*BTDS*/ "Your Post Goes Against Our Community Standards"),
        I = s._( /*BTDS*/ "Your Comment Goes Against Our Community Standards"),
        T = s._( /*BTDS*/ "Your Story Goes Against Our Community Standards"),
        D = s._( /*BTDS*/ "Your Message Goes Against Our Community Standards"),
        x = s._( /*BTDS*/ "Your Guide Goes Against Our Community Standards"),
        $ = s._( /*BTDS*/ "Your Post Goes Against Our Branded Content Policies"),
        P = s._( /*BTDS*/ "Request Review"),
        N = s._( /*BTDS*/ "Request Review"),
        M = s._( /*BTDS*/ "When you request a review, we'll review your post to determine if it violates our {communityGuidelinesLink}. All review decisions are final.", [s._param("communityGuidelinesLink", d)]),
        w = s._( /*BTDS*/ "When you request a review, we'll review your comment to determine if it violates our {communityGuidelinesLink}. All review decisions are final.", [s._param("communityGuidelinesLink", d)]),
        A = s._( /*BTDS*/ "Request Review"),
        F = s._( /*BTDS*/ "Think we made a mistake?"),
        O = s._( /*BTDS*/ "We'll use your feedback to understand problems we're having with spam on Instagram."),
        B = s._( /*BTDS*/ "Tell us");
    l.worldHealthOrganizationLink = c, l.communityGuidelinesLink = d, l.brandedContentPoliciesLink = p, l.STRIKE_LEVEL = _, l.TAKEDOWN_TYPE = f, l.SPAM_VIOLATION_TYPE = g, l.VIOLATION_CONTENT_GROUP = h, l.ESCALATION_REPEAT_PAGE_LIST_VIEW_LIMIT = y, l.ESCALATION_INFORMATION_REPEAT_PAGE_HEADER_LESS_THAN_THRESHOLD = C, l.ESCALATION_INFORMATION_REPEAT_PAGE_HEADER_HEADER_LARGER_THAN_THRESHOLD = b, l.ESCALATION_INFORMATION_REPEAT_PAGE_BODY_LESS_THAN_THRESHOLD_GAIN_FRAMING = v, l.ESCALATION_INFORMATION_REPEAT_PAGE_BODY_LARGER_THAN_THRESHOLD_GAIN_FRAMING = S, l.RESOURCES = R, l.APPEAL = L, l.APPEAL_MESSAGE_TEXT = E, l.POST_REMOVAL_HEADER = k, l.COMMENT_REMOVAL_HEADER = I, l.STORY_REMOVAL_HEADER = T, l.MESSAGE_REMOVAL_HEADER = D, l.GUIDE_REMOVAL_HEADER = x, l.BRANDED_CONTENT_REMOVAL_HEADER = $, l.PAGE_TITLE = P, l.REQUEST_REVIEW_MESSAGE_HEADER = N, l.MESSAGE_FOR_MEDIA_REVIEW_REQUEST = M, l.MESSAGE_FOR_COMMENT_REVIEW_REQUEST = w, l.FORM_BUTTON_APPEAL = A, l.APPEAL_PAGE_FEEDBACK_TITLE_TEXT = F, l.APPEAL_PAGE_FEEDBACK_HEADER_TEXT = O, l.APPEAL_PAGE_FEEDBACK_BUTTON_TEXT = B
}), 226)