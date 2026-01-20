__d("MSGDataclassTypes.flow", ["$InternalEnum"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = (e = n("$InternalEnum"))({
            LlmOutput: "llm_output",
            SendQuery: "send_query",
            StartTyping: "start_typing",
            StopTyping: "stop_typing",
            VideoAboutToFinish: "video_about_to_finish"
        }),
        s = e({
            SummarizeInboxFnfMessages: "SUMMARIZE_INBOX_FNF_MESSAGES",
            PsiQueryPlan: "PSI_QUERY_PLAN"
        }),
        u = e({
            End: "END",
            Start: "START"
        }),
        c = e({
            CopyToClipboard: "COPY_TO_CLIPBOARD",
            SendToChat: "SEND_TO_CHAT",
            FollowUpPrompt: "FOLLOW_UP_PROMPT"
        }),
        d = e({
            Keyword: "KEYWORD",
            Method: "METHOD",
            Str: "STR",
            Number: "NUMBER",
            Comment: "COMMENT",
            Default: "DEFAULT"
        }),
        m = e({
            Follow: "FOLLOW",
            Unfollow: "UNFOLLOW",
            Join: "JOIN",
            Leave: "LEAVE"
        }),
        p = e({
            Group: "GROUP",
            Page: "PAGE",
            CalendarEvent: "CALENDAR_EVENT"
        }),
        _ = e({
            HorizontalLine: "HORIZONTAL_LINE",
            Dot: "DOT"
        }),
        f = e({
            OpenFullView: "OPEN_FULL_VIEW",
            CancelReasoning: "CANCEL_REASONING"
        }),
        g = e({
            Fetching: "FETCHING",
            Fetched: "FETCHED",
            Failed: "FAILED"
        }),
        h = e({
            Generating: "GENERATING",
            Ready: "READY",
            Failed: "FAILED"
        }),
        y = e({
            Imagine: "IMAGINE",
            Animate: "ANIMATE",
            Memu: "MEMU"
        }),
        C = e({
            Fetching: "FETCHING",
            Fetched: "FETCHED",
            Failed: "FAILED"
        }),
        b = e({
            Start: "START",
            End: "END"
        }),
        v = e({
            Circle: "CIRCLE",
            Square: "SQUARE",
            Vertical: "VERTICAL"
        }),
        S = e({
            Top: "TOP",
            Center: "CENTER"
        }),
        R = e({
            InThread: "IN_THREAD",
            BottomSheet: "BOTTOM_SHEET"
        }),
        L = e({
            Bing: "BING",
            Brave: "BRAVE",
            Google: "GOOGLE",
            HelpCenter: "HELP_CENTER",
            InHouse: "IN_HOUSE",
            Kss: "KSS",
            Mase: "MASE"
        }),
        E = e({
            Landscape: "LANDSCAPE",
            Portrait: "PORTRAIT"
        }),
        k = e({
            GroupPost: "GROUP_POST",
            PagePost: "PAGE_POST"
        }),
        I = e({
            Planned: "PLANNED",
            InProgress: "IN_PROGRESS",
            Completed: "COMPLETED",
            Stopped: "STOPPED"
        }),
        T = e({
            Facebook: "FACEBOOK",
            Instagram: "INSTAGRAM",
            Threads: "THREADS"
        }),
        D = e({
            FacebookPost: "FACEBOOK_POST",
            InstagramPost: "INSTAGRAM_POST",
            ThreadsPost: "THREADS_POST",
            ThirdParty: "THIRD_PARTY"
        }),
        x = e({
            Thinking: "THINKING",
            WebSearch: "WEB_SEARCH",
            MetaSearch: "META_SEARCH"
        }),
        $ = e({
            Details: "DETAILS"
        }),
        P = e({
            Steps: "STEPS",
            Sources: "SOURCES"
        }),
        N = e({
            Gmail: "GMAIL",
            GoogleCalendar: "GOOGLE_CALENDAR",
            OutlookCalendar: "OUTLOOK_CALENDAR"
        }),
        M = e({
            Initiated: "INITIATED",
            Linked: "LINKED",
            Unlinked: "UNLINKED"
        }),
        w = e({
            ContextualMenu: "CONTEXTUAL_MENU",
            AiLookup: "AI_LOOKUP"
        }),
        A = e({
            Restaurant: "RESTAURANT",
            Movie: "MOVIE",
            TvShows: "TV_SHOWS",
            Celebrity: "CELEBRITY",
            SportsTeam: "SPORTS_TEAM",
            InfoTerm: "INFO_TERM"
        }),
        F = e({
            Reasoning: "REASONING",
            Responding: "RESPONDING"
        }),
        O = e({
            Default: "DEFAULT",
            CriticalUserMessage: "CRITICAL_USER_MESSAGE",
            NonCriticalAdminXma: "NON_CRITICAL_ADMIN_XMA"
        }),
        B = e({
            ThreadviewSuggestedPrompt: "THREADVIEW_SUGGESTED_PROMPT",
            TypeaheadSuggestedPrompt: "TYPEAHEAD_SUGGESTED_PROMPT",
            SuggestedPrompt: "SUGGESTED_PROMPT",
            NullStatePrompt: "NULL_STATE_PROMPT",
            UserInputPrompt: "USER_INPUT_PROMPT",
            GenericPrompt: "GENERIC_PROMPT",
            ThreadviewUserInputPrompt: "THREADVIEW_USER_INPUT_PROMPT",
            Icebreakers: "ICEBREAKERS",
            ThreadSurfingPrompt: "THREAD_SURFING_PROMPT",
            MetaAiVoiceConversationStarter: "META_AI_VOICE_CONVERSATION_STARTER",
            MetaAiTextConversationStarter: "META_AI_TEXT_CONVERSATION_STARTER",
            MetaAiFabHint: "META_AI_FAB_HINT",
            AiLookup: "AI_LOOKUP"
        }),
        W = e({
            DeleteBackupStateOnClient: "DELETE_BACKUP_STATE_ON_CLIENT",
            IssueCheckBackupStateTask: "ISSUE_CHECK_BACKUP_STATE_TASK",
            UpsertStatusTrigger: "UPSERT_STATUS_TRIGGER",
            UpsertReenrollmentTrigger: "UPSERT_REENROLLMENT_TRIGGER",
            UpdateInitializeRestoreResult: "UPDATE_INITIALIZE_RESTORE_RESULT",
            InitializeRestore: "INITIALIZE_RESTORE",
            DeleteAndInsertPakeMessage: "DELETE_AND_INSERT_PAKE_MESSAGE",
            RotateDeviceKeysStart: "ROTATE_DEVICE_KEYS_START",
            LegacyRetroactiveBackup: "LEGACY_RETROACTIVE_BACKUP",
            UpdatePbqWithNeedsBackupUploadStatus: "UPDATE_PBQ_WITH_NEEDS_BACKUP_UPLOAD_STATUS",
            SyncDeviceCreationTimestamp: "SYNC_DEVICE_CREATION_TIMESTAMP"
        }),
        q = e({
            Message: "MESSAGE",
            Thread: "THREAD"
        }),
        U = e({
            UpsertBackupItem: "UPSERT_BACKUP_ITEM",
            RemoveBackupItem: "REMOVE_BACKUP_ITEM"
        }),
        V = e({
            Retroactive: "RETROACTIVE",
            Realtime: "REALTIME",
            InfiniteRetroactive: "INFINITE_RETROACTIVE",
            Retry: "RETRY"
        }),
        H = e({
            Before: "BEFORE",
            After: "AFTER"
        }),
        G = e({
            Photo: "PHOTO",
            Permanent: "PERMANENT",
            Ephemeral: "EPHEMERAL",
            Video: "VIDEO",
            Gif: "GIF",
            Audio: "AUDIO",
            File: "FILE",
            Raven: "RAVEN",
            UnreadRaven: "UNREAD_RAVEN",
            ShareIgMedia: "SHARE_IG_MEDIA",
            ShareLink: "SHARE_LINK",
            ShareIgClips: "SHARE_IG_CLIPS",
            Shh: "SHH",
            StoryReply: "STORY_REPLY",
            DisappearingMessage: "DISAPPEARING_MESSAGE",
            RavenSeen: "RAVEN_SEEN",
            RavenReplayed: "RAVEN_REPLAYED",
            RavenReadOnce: "RAVEN_READ_ONCE",
            RavenReplayable: "RAVEN_REPLAYABLE",
            RavenPermanent: "RAVEN_PERMANENT",
            ActionLog: "ACTION_LOG"
        }),
        z = e({
            HistoryRestore: "HISTORY_RESTORE",
            Reporting: "REPORTING",
            Fts: "FTS",
            NewMemberExport: "NEW_MEMBER_EXPORT",
            MpsReadApis: "MPS_READ_APIS"
        }),
        j = e({
            NotApplicable: "NOT_APPLICABLE",
            NeedsUpload: "NEEDS_UPLOAD",
            AlreadyUploaded: "ALREADY_UPLOADED"
        }),
        K = e({
            Success: "SUCCESS",
            RetryableException: "RETRYABLE_EXCEPTION",
            PermanentFailure: "PERMANENT_FAILURE"
        }),
        Q = e({
            Fbn: "FBN",
            Instamadillo: "INSTAMADILLO",
            Unknown: "UNKNOWN"
        }),
        X = e({
            Unknown: "UNKNOWN",
            Memu: "MEMU",
            Synthetic: "SYNTHETIC",
            UserUploaded: "USER_UPLOADED"
        }),
        Y = e({
            AskMetaAi: "ASK_META_AI",
            Summarize: "SUMMARIZE"
        }),
        J = e({
            GetInfo: "GET_INFO",
            GetRestaurantInfo: "GET_RESTAURANT_INFO",
            Reviews: "REVIEWS",
            MenuHighlights: "MENU_HIGHLIGHTS",
            Address: "ADDRESS",
            WhereToWatch: "WHERE_TO_WATCH",
            LatestNews: "LATEST_NEWS",
            FindNextGame: "FIND_NEXT_GAME",
            ResponseCard: "RESPONSE_CARD"
        }),
        Z = e({
            Restaurant: "RESTAURANT",
            Movie: "MOVIE",
            TvShows: "TV_SHOWS",
            Celebrity: "CELEBRITY",
            SportsTeam: "SPORTS_TEAM"
        }),
        ee = e({
            MagicModBackdrop: "MAGIC_MOD_BACKDROP",
            MagicModRestyle: "MAGIC_MOD_RESTYLE",
            Imagine: "IMAGINE",
            Memu: "MEMU",
            HiddenMetadata: "HIDDEN_METADATA",
            AiVoiceNotes: "AI_VOICE_NOTES"
        }),
        te = e({
            XmaWebUrl: "XMA_WEB_URL",
            XmaOpenNative: "XMA_OPEN_NATIVE",
            XmaMsgExternalLinkShare: "XMA_MSG_EXTERNAL_LINK_SHARE",
            XmaGenAiSearchPluginResponseSources: "XMA_GEN_AI_SEARCH_PLUGIN_RESPONSE_SOURCES",
            XmaSharedAlbumViewer: "XMA_SHARED_ALBUM_VIEWER",
            XmaMetaAiSingleSubscription: "XMA_META_AI_SINGLE_SUBSCRIPTION",
            XmaMetaAiSubscriptions: "XMA_META_AI_SUBSCRIPTIONS",
            XmaMetaAiReminders: "XMA_META_AI_REMINDERS",
            XmaMetaAiTask: "XMA_META_AI_TASK",
            XmaGamePlay: "XMA_GAME_PLAY",
            ViewSingleAiTask: "VIEW_SINGLE_AI_TASK",
            ViewAllAiTasks: "VIEW_ALL_AI_TASKS",
            XmaMetaAiLocation: "XMA_META_AI_LOCATION",
            XmaMetaAiLookupEntity: "XMA_META_AI_LOOKUP_ENTITY",
            XmaP2POpgTransfer: "XMA_P2P_OPG_TRANSFER",
            MarketplaceXmaCallFunction: "MARKETPLACE_XMA_CALL_FUNCTION",
            XmaMetaAiDigestSeeSummary: "XMA_META_AI_DIGEST_SEE_SUMMARY",
            XmaMusicArtist: "XMA_MUSIC_ARTIST",
            MarketplaceXmatCallFunction: "MARKETPLACE_XMAT_CALL_FUNCTION"
        }),
        ne = e({
            PaidPartnership: "PAID_PARTNERSHIP",
            NoBranding: "NO_BRANDING"
        }),
        re = e({
            Imagine: "IMAGINE",
            Imaginev2: "IMAGINEV2",
            Imagineme: "IMAGINEME"
        }),
        oe = e({
            Animate: "ANIMATE",
            AnimateImagineme: "ANIMATE_IMAGINEME"
        }),
        ae = e({
            Mention: "MENTION",
            SuperReact: "SUPER_REACT",
            StoryReply: "STORY_REPLY",
            MessageReply: "MESSAGE_REPLY",
            ContentReply: "CONTENT_REPLY",
            ContentMention: "CONTENT_MENTION",
            ContentShare: "CONTENT_SHARE",
            OnPlatform: "ON_PLATFORM",
            OffPlatform: "OFF_PLATFORM",
            MessageForward: "MESSAGE_FORWARD",
            Avatar: "AVATAR",
            SocialSticker: "SOCIAL_STICKER",
            NoteReply: "NOTE_REPLY",
            InvokesGenAiResponse: "INVOKES_GEN_AI_RESPONSE",
            SentFromGenAiBot: "SENT_FROM_GEN_AI_BOT",
            DisappearingMessage: "DISAPPEARING_MESSAGE",
            IncludesOnPlatformContent: "INCLUDES_ON_PLATFORM_CONTENT",
            IncludesOffPlatformContent: "INCLUDES_OFF_PLATFORM_CONTENT",
            IncludesLink: "INCLUDES_LINK",
            MultitabEnv: "MULTITAB_ENV",
            PowerUp: "POWER_UP",
            MsysSend: "MSYS_SEND",
            EditMessage: "EDIT_MESSAGE",
            VanishMode: "VANISH_MODE",
            Superlative: "SUPERLATIVE",
            Raven: "RAVEN",
            Hotlike: "HOTLIKE",
            IsDialtone: "IS_DIALTONE",
            MessageReshare: "MESSAGE_RESHARE",
            PostReply: "POST_REPLY",
            IsNotDialtone: "IS_NOT_DIALTONE",
            ThirdPartyReshare: "THIRD_PARTY_RESHARE",
            ZeroBalanceDetected: "ZERO_BALANCE_DETECTED",
            ConversationStarter: "CONVERSATION_STARTER",
            AnimatedAiSticker: "ANIMATED_AI_STICKER",
            AiGeneratedSticker: "AI_GENERATED_STICKER",
            MagicModImage: "MAGIC_MOD_IMAGE",
            ShareOfOriginalUserContent: "SHARE_OF_ORIGINAL_USER_CONTENT",
            LightweightInteractionAsStoryReply: "LIGHTWEIGHT_INTERACTION_AS_STORY_REPLY",
            WriteWithMetaAi: "WRITE_WITH_META_AI",
            AvatarStyle_1: "AVATAR_STYLE_1",
            AvatarStyle_2: "AVATAR_STYLE_2",
            MetaAiEntitySuggestedPrompts: "META_AI_ENTITY_SUGGESTED_PROMPTS",
            ContentConversationStarter: "CONTENT_CONVERSATION_STARTER",
            MetaAiIntents: "META_AI_INTENTS",
            QuicksnapReply: "QUICKSNAP_REPLY",
            ContentBasedSparks: "CONTENT_BASED_SPARKS"
        }),
        ie = e({
            Memu: "MEMU",
            Imagine: "IMAGINE",
            ImagineRestyle: "IMAGINE_RESTYLE"
        }),
        le = e({
            Reminder: "REMINDER",
            Subscription: "SUBSCRIPTION"
        }),
        se = e({
            Text: "text",
            Image: "image",
            Voice: "voice",
            Link_1p: "link_1p",
            Link_3p: "link_3p"
        }),
        ue = e({
            MothersDay: "MOTHERS_DAY",
            FathersDay: "FATHERS_DAY",
            Graduation: "GRADUATION",
            NationalSelfie: "NATIONAL_SELFIE",
            PhIndependenceDay: "PH_INDEPENDENCE_DAY",
            JulyFourth: "JULY_FOURTH",
            FriendshipDay: "FRIENDSHIP_DAY"
        }),
        ce = e({
            Birthday: "BIRTHDAY",
            Attribution: "ATTRIBUTION"
        }),
        de = e({
            Note: "NOTE",
            Story: "STORY",
            Profile: "PROFILE",
            Clip: "CLIP",
            Feed: "FEED",
            Live: "LIVE",
            Comment: "COMMENT",
            LocationShare: "LOCATION_SHARE",
            ReelsAudio: "REELS_AUDIO",
            MediaNote: "MEDIA_NOTE",
            StoryHighlight: "STORY_HIGHLIGHT",
            SocialContext: "SOCIAL_CONTEXT"
        }),
        me = e({
            Mention: "MENTION",
            Reply: "REPLY"
        }),
        pe = e({
            Share: "SHARE",
            Reply: "REPLY",
            React: "REACT",
            Mention: "MENTION"
        }),
        _e = e({
            Undefined: "UNDEFINED",
            Genmoji: "GENMOJI",
            Metamoji: "METAMOJI",
            AnimatedEmoji: "ANIMATED_EMOJI"
        }),
        fe = e({
            GenAiGetInfo: "GEN_AI_GET_INFO",
            GenAiReminder: "GEN_AI_REMINDER",
            GenAiThreadSurfing: "GEN_AI_THREAD_SURFING"
        }),
        ge = e({
            Unknown: "UNKNOWN",
            AnimatedThankImage: "ANIMATED_THANK_IMAGE",
            AnimatedThankImageWithTextMessage: "ANIMATED_THANK_IMAGE_WITH_TEXT_MESSAGE"
        }),
        he = e({
            Unknown: "UNKNOWN",
            BulkReply: "BULK_REPLY",
            AutoReply: "AUTO_REPLY"
        }),
        ye = e({
            AttachmentPreviewMedia: "ATTACHMENT_PREVIEW_MEDIA",
            AttachmentPreviewHeaderMedia: "ATTACHMENT_PREVIEW_HEADER_MEDIA"
        }),
        Ce = e({
            Simple: "SIMPLE",
            Retro: "RETRO",
            Messages: "MESSAGES"
        }),
        be = e({
            Simple: "SIMPLE",
            Retro: "RETRO",
            Messages: "MESSAGES"
        }),
        ve = e({
            Unactioned: "UNACTIONED",
            Accepted: "ACCEPTED",
            Deleted: "DELETED"
        }),
        Se = e({
            FbmInbox: "FBM_INBOX",
            Profile: "PROFILE",
            Feed: "FEED",
            FbSearch: "FB_SEARCH",
            Watch: "WATCH",
            Shorts: "SHORTS",
            Ufi: "UFI",
            Ctm: "CTM",
            Cts: "CTS",
            Psrib: "PSRIB",
            Srib: "SRIB",
            Rta: "RTA",
            Mp: "MP",
            CommentMentions: "COMMENT_MENTIONS",
            ZorroMessage: "ZORRO_MESSAGE",
            FbHelpCenterXsMetaAi: "FB_HELP_CENTER_XS_META_AI",
            Dating: "DATING",
            IgReels: "IG_REELS",
            IgStory: "IG_STORY",
            IgFeed: "IG_FEED",
            IgProfile: "IG_PROFILE",
            IgNotes: "IG_NOTES",
            IgLive: "IG_LIVE",
            IgExternalLink: "IG_EXTERNAL_LINK",
            IgComment: "IG_COMMENT",
            FbNotes: "FB_NOTES",
            FbGroups: "FB_GROUPS",
            GenAiSuggestedPrompts: "GEN_AI_SUGGESTED_PROMPTS",
            GenAiMultiModal: "GEN_AI_MULTI_MODAL",
            GenAiFlAshImagine: "GEN_AI_FlASH_IMAGINE",
            GenAiAssistant: "GEN_AI_ASSISTANT",
            GenAiLocation: "GEN_AI_LOCATION",
            Sharesheet: "SHARESHEET",
            ProductHighlights: "PRODUCT_HIGHLIGHTS",
            MagicMessenger: "MAGIC_MESSENGER",
            SpectraAction: "SPECTRA_ACTION"
        }),
        Re = e({
            MsgrE2EeGenai: "MSGR_E2EE_GENAI"
        }),
        Le = e({
            Statusupdate: "STATUSUPDATE",
            Grouppost: "GROUPPOST",
            Shareurl: "SHAREURL",
            Unifiedresponse: "UNIFIEDRESPONSE"
        }),
        Ee = e({
            Single: "SINGLE",
            Hscroll: "HSCROLL",
            Xcenter: "XCENTER",
            Portrait: "PORTRAIT",
            Layered: "LAYERED",
            Placeholder: "PLACEHOLDER",
            ExpiredPlaceholder: "EXPIRED_PLACEHOLDER",
            PilePrompt: "PILE_PROMPT",
            Stack: "STACK",
            SharedStack: "SHARED_STACK",
            StackCard: "STACK_CARD",
            StandardDxma: "STANDARD_DXMA",
            DxmaPlaceholder: "DXMA_PLACEHOLDER",
            Grid: "GRID"
        }),
        ke = e({
            Share: "SHARE",
            Reply: "REPLY",
            Mention: "MENTION",
            Bump: "BUMP"
        }),
        Ie = e({
            XmaWebUrl: "XMA_WEB_URL"
        }),
        Te = e({
            Mention: "MENTION",
            Reply: "REPLY"
        }),
        De = e({
            Note: "NOTE",
            Prompt: "PROMPT",
            PromptResponse: "PROMPT_RESPONSE"
        }),
        xe = e({
            Video: "VIDEO",
            Image: "IMAGE",
            Other: "OTHER"
        }),
        $e = e({
            Love: "LOVE",
            Giftwrap: "GIFTWRAP",
            Celebration: "CELEBRATION",
            Fire: "FIRE",
            AvatarLove: "AVATAR_LOVE",
            AvatarAngry: "AVATAR_ANGRY",
            AvatarCry: "AVATAR_CRY",
            AvatarLaugh: "AVATAR_LAUGH",
            Halloween: "HALLOWEEN",
            NomNomDash: "NOM_NOM_DASH",
            NewYears: "NEW_YEARS",
            ValentinesDay: "VALENTINES_DAY",
            AntiValentines: "ANTI_VALENTINES"
        }),
        Pe = e({
            None: "NONE",
            BasicSuperReactAnimation: "BASIC_SUPER_REACT_ANIMATION",
            FbEmoji: "FB_EMOJI",
            NonDefaultEmoji: "NON_DEFAULT_EMOJI"
        }),
        Ne = e({
            Text: "TEXT",
            Media: "MEDIA"
        }),
        Me = e({
            SenderParent: "SENDER_PARENT",
            RecipientParent: "RECIPIENT_PARENT",
            Classifier: "CLASSIFIER",
            ReactiveEnforcement: "REACTIVE_ENFORCEMENT"
        }),
        we = e({
            Takedown: "TAKEDOWN",
            Restore: "RESTORE"
        }),
        Ae = e({
            Unknown: "UNKNOWN",
            SoftDeleteWithAppeal: "SOFT_DELETE_WITH_APPEAL",
            SoftDeleteWithoutAppeal: "SOFT_DELETE_WITHOUT_APPEAL",
            PermanentDelete: "PERMANENT_DELETE",
            SoftDeleteWithAppealParentUnviewable: "SOFT_DELETE_WITH_APPEAL_PARENT_UNVIEWABLE",
            SoftDeleteWithoutAppealParentUnviewable: "SOFT_DELETE_WITHOUT_APPEAL_PARENT_UNVIEWABLE"
        }),
        Fe = e({
            Unknown: "UNKNOWN",
            TwoOptionCombined: "TWO_OPTION_COMBINED",
            IgTwoOptionCombined: "IG_TWO_OPTION_COMBINED",
            FiveOptionStarRating: "FIVE_OPTION_STAR_RATING"
        }),
        Oe = e({
            Unknown: "UNKNOWN",
            Location: "LOCATION",
            People: "PEOPLE",
            Event: "EVENT",
            ResharedPost: "RESHARED_POST",
            ResharedContent: "RESHARED_CONTENT",
            Page: "PAGE",
            Fundraiser: "FUNDRAISER",
            Product: "PRODUCT",
            AntiBully: "ANTI_BULLY",
            Instagram: "INSTAGRAM"
        }),
        Be = e({
            Unspecified: "UNSPECIFIED",
            QuickEmoji: "QUICK_EMOJI",
            Avatar: "AVATAR",
            SuggestedReply: "SUGGESTED_REPLY",
            PostLwrSuggestedReply: "POST_LWR_SUGGESTED_REPLY",
            WriteWithAi: "WRITE_WITH_AI",
            GifLightWeight: "GIF_LIGHT_WEIGHT",
            StickerLightWeight: "STICKER_LIGHT_WEIGHT",
            QuickEmojiPalette: "QUICK_EMOJI_PALETTE",
            SuggestedText: "SUGGESTED_TEXT",
            SuggestedEmoji: "SUGGESTED_EMOJI",
            SuggestedEmojiText: "SUGGESTED_EMOJI_TEXT"
        }),
        We = e({
            RequestStart: "REQUEST_START",
            Searching: "SEARCHING",
            Imagining: "IMAGINING",
            UnderstandingImage: "UNDERSTANDING_IMAGE",
            Generating: "GENERATING",
            StreamingImage: "STREAMING_IMAGE"
        }),
        qe = e({
            BanUser: "BAN_USER",
            RemoveUser: "REMOVE_USER",
            SuspendUser: "SUSPEND_USER",
            RemoveMessage: "REMOVE_MESSAGE",
            ReportMessage: "REPORT_MESSAGE",
            HideMessage: "HIDE_MESSAGE"
        }),
        Ue = e({
            Foo: "FOO",
            Bar: "BAR",
            Baz: "BAZ"
        }),
        Ve = e({
            Foo: "FOO",
            Bar: "BAR",
            Baz: "BAZ"
        }),
        He = e({
            Untranscribed: "UNTRANSCRIBED",
            Transcribing: "TRANSCRIBING",
            Success: "SUCCESS",
            Error: "ERROR",
            UnsupportedLanguage: "UNSUPPORTED_LANGUAGE"
        }),
        Ge = e({
            Unknown: "UNKNOWN",
            Product: "PRODUCT",
            Faq: "FAQ",
            Chat: "CHAT",
            Post: "POST",
            Other: "OTHER"
        }),
        ze = e({
            Unknown: "UNKNOWN",
            Product: "PRODUCT",
            Faq: "FAQ",
            Chat: "CHAT",
            Post: "POST",
            Pricelist: "PRICELIST",
            Other: "OTHER"
        }),
        je = e({
            Keyword: "KEYWORD",
            Method: "METHOD",
            Str: "STR",
            Number: "NUMBER",
            Comment: "COMMENT",
            Default: "DEFAULT"
        }),
        Ke = e({
            Chevron: "CHEVRON"
        }),
        Qe = e({
            Square: "SQUARE",
            Circle: "CIRCLE"
        }),
        Xe = e({
            Album: "ALBUM",
            Clips: "CLIPS",
            Video: "VIDEO"
        }),
        Ye = e({
            Test: "TEST",
            None: "NONE",
            IgMediaShare: "IG_MEDIA_SHARE",
            IgMultipostShare: "IG_MULTIPOST_SHARE",
            IgStoryReply: "IG_STORY_REPLY",
            IgStoryPhotoShare: "IG_STORY_PHOTO_SHARE",
            IgStoryPhotoMention: "IG_STORY_PHOTO_MENTION",
            IgClipsShare: "IG_CLIPS_SHARE",
            IgSingleVideoPostShare: "IG_SINGLE_VIDEO_POST_SHARE",
            IgStoryVideoShare: "IG_STORY_VIDEO_SHARE",
            IgStoryReaction: "IG_STORY_REACTION",
            IgIgtvShare: "IG_IGTV_SHARE",
            IgShopShare: "IG_SHOP_SHARE",
            IgProfileShare: "IG_PROFILE_SHARE",
            IgStoryPhotoHighlightShare: "IG_STORY_PHOTO_HIGHLIGHT_SHARE",
            IgStoryVideoHighlightShare: "IG_STORY_VIDEO_HIGHLIGHT_SHARE",
            IgStoryVideoMention: "IG_STORY_VIDEO_MENTION",
            IgStoryHighlightReply: "IG_STORY_HIGHLIGHT_REPLY",
            IgStoryHighlightReaction: "IG_STORY_HIGHLIGHT_REACTION",
            IgExternalLink: "IG_EXTERNAL_LINK",
            IgReceiverFetch: "IG_RECEIVER_FETCH",
            IgTextPostAppShare: "IG_TEXT_POST_APP_SHARE",
            FbFeedShare: "FB_FEED_SHARE",
            FbStoryReply: "FB_STORY_REPLY",
            FbStoryShare: "FB_STORY_SHARE",
            FbStoryMention: "FB_STORY_MENTION",
            FbFeedVideoShare: "FB_FEED_VIDEO_SHARE",
            FbGamingCustomUpdate: "FB_GAMING_CUSTOM_UPDATE",
            FbProducerStoryReply: "FB_PRODUCER_STORY_REPLY",
            FbEvent: "FB_EVENT",
            FbFeedPostPrivateReply: "FB_FEED_POST_PRIVATE_REPLY",
            FbShort: "FB_SHORT",
            FbCommentMentionShare: "FB_COMMENT_MENTION_SHARE",
            FbPostMention: "FB_POST_MENTION",
            FbFeedPostReactionReply: "FB_FEED_POST_REACTION_REPLY",
            MsgExternalLinkShare: "MSG_EXTERNAL_LINK_SHARE",
            MsgP2PPayment: "MSG_P2P_PAYMENT",
            MsgOpgP2PPayment: "MSG_OPG_P2P_PAYMENT",
            MsgLocationSharingDeprecated: "MSG_LOCATION_SHARING_DEPRECATED",
            MsgLocationSharingV2: "MSG_LOCATION_SHARING_V2",
            MsgReceiverFetch: "MSG_RECEIVER_FETCH",
            MsgIgMediaShare: "MSG_IG_MEDIA_SHARE",
            MsgGenAiSearchPluginResponse: "MSG_GEN_AI_SEARCH_PLUGIN_RESPONSE",
            MsgReelsList: "MSG_REELS_LIST",
            MsgContact: "MSG_CONTACT",
            MsgFile: "MSG_FILE",
            MsgAiContact: "MSG_AI_CONTACT",
            MsgMemoriesShare: "MSG_MEMORIES_SHARE",
            MsgEarlyAccessFbShare: "MSG_EARLY_ACCESS_FB_SHARE",
            MsgSharedAlbum: "MSG_SHARED_ALBUM",
            MsgPhoneNumber: "MSG_PHONE_NUMBER",
            MsgPrivateXma: "MSG_PRIVATE_XMA",
            MsgMusicSticker: "MSG_MUSIC_STICKER",
            MsgReceiverFetchFallback: "MSG_RECEIVER_FETCH_FALLBACK",
            MsgAiBotSearchResult: "MSG_AI_BOT_SEARCH_RESULT",
            MsgGenAiSubscription: "MSG_GEN_AI_SUBSCRIPTION",
            MsgGenAiReminder: "MSG_GEN_AI_REMINDER",
            MsgGenAiTask: "MSG_GEN_AI_TASK",
            MsgGenAi_1PSearchResult: "MSG_GEN_AI_1P_SEARCH_RESULT",
            MsgGenAiMemuOnboardingResponse: "MSG_GEN_AI_MEMU_ONBOARDING_RESPONSE",
            MsgGenAiRichResponse: "MSG_GEN_AI_RICH_RESPONSE",
            RtcAudioCall: "RTC_AUDIO_CALL",
            RtcVideoCall: "RTC_VIDEO_CALL",
            RtcMissedAudioCall: "RTC_MISSED_AUDIO_CALL",
            RtcMissedVideoCall: "RTC_MISSED_VIDEO_CALL",
            RtcGroupAudioCall: "RTC_GROUP_AUDIO_CALL",
            RtcGroupVideoCall: "RTC_GROUP_VIDEO_CALL",
            RtcMissedGroupAudioCall: "RTC_MISSED_GROUP_AUDIO_CALL",
            RtcMissedGroupVideoCall: "RTC_MISSED_GROUP_VIDEO_CALL",
            RtcOngoingVideoCall: "RTC_ONGOING_VIDEO_CALL",
            RtcOngoingAudioCall: "RTC_ONGOING_AUDIO_CALL",
            LiveLocation: "LIVE_LOCATION",
            OcAvatarStaticSticker: "OC_AVATAR_STATIC_STICKER"
        }),
        Je = e({
            None: "NONE",
            Fb: "FB",
            FbAlwaysWhite: "FB_ALWAYS_WHITE",
            DotsThreeHorizontal: "DOTS_THREE_HORIZONTAL",
            ChevronDown: "CHEVRON_DOWN",
            FbInfoSmall: "FB_INFO_SMALL"
        }),
        Ze = e({
            Default: "DEFAULT",
            P2PPreviewImageWithTextOverlay: "P2P_PREVIEW_IMAGE_WITH_TEXT_OVERLAY",
            Playable: "PLAYABLE",
            AutoPlayable: "AUTO_PLAYABLE",
            BlurredImage: "BLURRED_IMAGE",
            BlurredPlayable: "BLURRED_PLAYABLE",
            InformTreatmentWithLabel: "INFORM_TREATMENT_WITH_LABEL",
            InformTreatmentWithWarningScreen: "INFORM_TREATMENT_WITH_WARNING_SCREEN",
            YoutubePlayer: "YOUTUBE_PLAYER",
            ImageWithPlayButton: "IMAGE_WITH_PLAY_BUTTON",
            Placeholder: "PLACEHOLDER",
            AutoPlayableWithAspectRatio: "AUTO_PLAYABLE_WITH_ASPECT_RATIO"
        }),
        et = e({
            OnTime: "ON_TIME",
            Delayed: "DELAYED",
            Cancelled: "CANCELLED",
            Arrived: "ARRIVED",
            Departed: "DEPARTED",
            Unknown: "UNKNOWN"
        }),
        tt = e({
            MediaLabel: "MEDIA_LABEL",
            Misinformation: "MISINFORMATION",
            PostCover: "POST_COVER",
            PostLabel: "POST_LABEL",
            Private: "PRIVATE",
            Sensitive: "SENSITIVE",
            WarningScreens: "WARNING_SCREENS"
        }),
        nt = e({
            None: "NONE",
            Collage: "COLLAGE",
            Photo: "PHOTO",
            Video: "VIDEO",
            MultiPhoto: "MULTI_PHOTO",
            MessengerIcon: "MESSENGER_ICON",
            InstagramIcon: "INSTAGRAM_ICON",
            ReelsIcon: "REELS_ICON",
            Live: "LIVE",
            YoutubeVideo: "YOUTUBE_VIDEO",
            YoutubeShorts: "YOUTUBE_SHORTS",
            Blur: "BLUR",
            Pill: "PILL"
        }),
        rt = e({
            Grid: "GRID",
            Hscroll: "HSCROLL",
            Portrait: "PORTRAIT",
            Single: "SINGLE",
            Vstack: "VSTACK",
            SharedStack: "SHARED_STACK"
        }),
        ot = e({
            Started: "STARTED",
            Ended: "ENDED",
            Active: "ACTIVE",
            Expired: "EXPIRED"
        }),
        at = e({
            Default: "DEFAULT",
            Rounded: "ROUNDED",
            BlurredCircle: "BLURRED_CIRCLE",
            TemplateAsset: "TEMPLATE_ASSET",
            DefaultWithGradient: "DEFAULT_WITH_GRADIENT"
        }),
        it = e({
            Paypal: "PAYPAL",
            Venmo: "VENMO"
        }),
        lt = e({
            Payment: "PAYMENT",
            Request: "REQUEST"
        }),
        st = e({
            None: "NONE",
            VodVideo: "VOD_VIDEO",
            LiveVideo: "LIVE_VIDEO",
            ShortsVideo: "SHORTS_VIDEO"
        }),
        ut = e({
            Missed: "MISSED",
            Ended: "ENDED",
            Started: "STARTED"
        }),
        ct = e({
            Video: "VIDEO",
            Audio: "AUDIO"
        }),
        dt = e({
            Default: "DEFAULT",
            Overlay: "OVERLAY"
        }),
        mt = e({
            Regular: "REGULAR",
            Bold: "BOLD"
        }),
        pt = e({
            Weekly: "WEEKLY",
            Daily: "DAILY"
        }),
        _t = e({
            Default: "DEFAULT",
            ThreadsIcon: "THREADS_ICON",
            FacebookIcon: "FACEBOOK_ICON",
            ExternalLinkIcon: "EXTERNAL_LINK_ICON",
            MessengerIcon: "MESSENGER_ICON",
            InstagramIcon: "INSTAGRAM_ICON",
            OculusIcon: "OCULUS_ICON",
            MetaAiIcon: "META_AI_ICON",
            MetaHorizonIcon: "META_HORIZON_ICON",
            VibesIcon: "VIBES_ICON"
        }),
        ft = e({
            Left: "LEFT",
            Center: "CENTER"
        }),
        gt = e({
            Default: "DEFAULT"
        }),
        ht = e({
            None: "NONE",
            YoutubeVideo: "YOUTUBE_VIDEO",
            YoutubeShorts: "YOUTUBE_SHORTS"
        });
    i.AiBotEmbodimentTrigger = l, i.ClientInstructionType = s, i.GenAiAddonActionAlignment = u, i.GenAiAddonActionType = c, i.GenAiCodeBlockType = d, i.GenAiCompactEntityActionType = m, i.GenAiCompactEntityType = p, i.GenAiDividerType = _, i.GenAiFooterActionType = f, i.GenAiImageAssetQueryStatus = g, i.GenAiImaginePrimitiveStatus = h, i.GenAiImagineType = y, i.GenAiMapQueryStatus = C, i.GenAiMediaHorizontalAlignment = b, i.GenAiMediaShape = v, i.GenAiMediaVerticalAlignment = S, i.GenAiMultipleResponseLayoutType = R, i.GenAiOrchestratorSearchEngine = L, i.GenAiPostOrientation = E, i.GenAiPostType = k, i.GenAiSearchPlannerStepStatus = I, i.GenAiSourceApp = T, i.GenAiSourcedItemType = D, i.GenAiThinkingStatusIcon = x, i.GenAiThinkingStatusSecondaryScreenId = $, i.GenAiThinkingStatusSecondaryScreenTabId = P, i.GenAiThirdPartyAccountLinkingIntegration = N, i.GenAiThirdPartyAccountLinkingIntegrationStatus = M, i.GenAiThreadSurfingActionType = w, i.GenAiThreadSurfingEntityType = A, i.GenAiUnifiedResponseSectionType = F, i.GenAiContextInjectionType = O, i.GenAiPromptType = B, i.MebSplitDatabaseExecutionType = W, i.MpsBackupContentType = q, i.MpsBackupOperation = U, i.MpsMessageBackupSource = V, i.MpsMessageRangeQueryDirection = H, i.MpsMessageTag = G, i.MpsQueryCaller = z, i.MpsServerAttachmentUploadStatus = j, i.MpsServerMessageUploadStatus = K, i.MpsUploadType = Q, i.XmsgaiBotResponseImagineSource = X, i.XmsgaiInvocationOptions = Y, i.XmsgaiLookupActionType = J, i.XmsgaiLookupEntityType = Z, i.XmsgaiProduct = ee, i.XmsgctaType = te, i.XmsgContentBrandingOption = ne, i.Xmsge2EeGenAiEncryptedImageProductType = re, i.Xmsge2EeGenAiEncryptedVideoProductType = oe, i.XmsgFeatureTags = ae, i.XmsgGenAiBotResponseProductType = ie, i.XmsgGenAiBotSubscriptionProductType = le, i.XmsgGenAiMessageType = se, i.XmsgHighlightsTabMoment = ue, i.XmsgHighlightsTabReplySourceType = ce, i.XmsgIgReceiverFetchContentType = de, i.XmsgIgReceiverFetchXmaMediaNoteFetchParamsMessageType = me, i.XmsgIgXmaActionType = pe, i.XmsgImageGlyphType = _e, i.XmsgInlineEntityType = fe, i.XmsgMarketplaceLightweightReplyType = ge, i.XmsgMarketplaceSmartRepliesTriggerType = he, i.XmsgMediaDispatchKey = ye, i.XmsgMemoriesE2EeSendTemplateType = Ce, i.XmsgMemoriesTemplateType = be, i.XmsgMessageRequestStatus = ve, i.XmsgMessageSendProductType = Se, i.XmsgMessageStreamingProductType = Re, i.XmsgMsgrReceiverFetchContentType = Le, i.XmsgMsgrReceiverFetchXmaLayoutType = Ee, i.XmsgMsgrXmaActionType = ke, i.XmsgMustacheCtaType = Ie, i.XmsgNoteMessageType = Te, i.XmsgNoteModelType = De, i.XmsgOculusMediaType = xe, i.XmsgPowerUpStyle = $e, i.XmsgReactionStyle = Pe, i.XmsgReportedMessageType = Ne, i.XmsgSpectraActionSource = Me, i.XmsgSpectraActionType = we, i.XmsgSpectraTakeDownActionType = Ae, i.XmsgStoryOverlayPollStyle = Fe, i.XmsgStoryOverlayTagType = Oe, i.XmsgStoryReplyType = Be, i.XmsgStreamStatusType = We, i.XmsgSuggestedModerationActionType = qe, i.XmsgTestEnum = Ue, i.XmsgTestMinimalEnum = Ve, i.XmsgTranscriptionStatus = He, i.XmsgXmaBizAiUnifiedResponseAttributionType = Ge, i.XmsgXmaBizAiUnifiedResponseSourceAttributionType = ze, i.XmsgXmaCodeBlockType = je, i.XmsgXmaCompactGenericTemplateAccessoryType = Ke, i.XmsgXmaCompactGenericTemplatePreviewStyle = Qe, i.XmsgXmaContentAttributionIcon = Xe, i.XmsgXmaContentType = Ye, i.XmsgXmaCtaIconType = Je, i.XmsgXmaCustomPreviewType = Ze, i.XmsgXmaFlightStatusEnum = et, i.XmsgXmaGatingType = tt, i.XmsgXmaImageDecorationType = nt, i.XmsgXmaLayoutType = rt, i.XmsgXmaLiveLocationSessionState = ot, i.XmsgXmaMessagingAttachmentFaviconStyle = at, i.XmsgXmaOpgP2pPaymentMethodType = it, i.XmsgXmaOpgP2pTransactionType = lt, i.XmsgXmaOverlayContentType = st, i.XmsgXmaRtcCallState = ut, i.XmsgXmaRtcCallType = ct, i.XmsgXmaStandardGenericBodyLayoutType = dt, i.XmsgXmaStandardGenericBodyTitleStyle = mt, i.XmsgXmaSubscriptionRecurrenceType = pt, i.XmsgXmaSubtitleDecorationType = _t, i.XmsgXmaVStackLayoutHeaderAlignmentType = ft, i.XmsgXmaVerifiedType = gt, i.XmsgXmaYoutubePreviewMediaType = ht
}), 66)