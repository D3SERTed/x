__d("PolarisConsentTypes", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
            DEFAULT: "default",
            EU: "eu",
            ROW: "row"
        },
        l = {
            AGE_CONSENT_KEY: "age_consent_state",
            DOB_CONSENT_KEY: "dob",
            EXISTING_USER_CONSENT_KEY: "existing_user_intro_state",
            PARENTAL_CONSENT_EMAIL_KEY: "parental_consent_email",
            PARENTAL_CONSENT_INTRO_KEY: "parental_consent_intro",
            TOS_CONSENT_KEY: "tos_data_policy_consent_state"
        },
        s = {
            BLOCKING: 11,
            CONSENTED: 2,
            DEFAULT_NOT_SEEN: 0,
            NOT_APPLICABLE: 4,
            REVIEWED: 1,
            WITHDRAWN: 3
        },
        u = {
            AGE_CONSENT_THREE_BUTTON: "age_consent_three_button",
            AGE_CONSENT_TWO_BUTTON: "age_consent_two_button",
            ALREADY_FINISHED: "already_finished",
            DOB: "dob",
            FINISHED: "finished",
            PARENTAL_CONSENT: "parental_consent",
            QP_INTRO: "qp_intro",
            TOS: "tos",
            TOS_AND_THREE_AGE_BUTTON: "tos_and_three_age_button",
            TOS_AND_TWO_AGE_BUTTON: "tos_and_two_age_button",
            UNDER_13: "under_13"
        },
        c = {
            ABOVE_18: "above_18",
            TEEN_13_18: "13_to_18",
            UNDER_13: "under_13",
            UNDER_18: "under_18"
        },
        d = {
            ACTIVITY_FEED: "activity_feed",
            BLOCK: "block",
            DEEP_LINK: "deep_link",
            DIALOG: "dialog",
            FULLSCREEN: "fullscreen",
            MEGAPHONE: "megaphone",
            REG: "reg"
        },
        m = {
            HAS_VALID_DOWNLOADABLE: "has_valid_downloadable",
            JOB_IN_PROGRESS: "job_in_progress",
            NO_VALID_DOWNLOADABLE: "no_valid_downloadable"
        },
        p = {
            APPROVE: "approve",
            DENY: "deny"
        };
    i.TosVersion = e, i.ConsentKeys = l, i.ConsentStates = s, i.ConsentScreenKeys = u, i.ConsentAgeBuckets = c, i.ConsentEntrypoints = d, i.DYIDownloadableContentStatus = m, i.ParentalConsentAction = p
}), 66)