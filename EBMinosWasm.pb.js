__d("EBMinosWasm.pb", ["WAProtoConst"], (function(t, n, r, o, a, i, l) {
    var e, s = {},
        u = {},
        c = {},
        d = {},
        m = {},
        p = {},
        _ = {},
        f = {},
        g = {},
        h = {},
        y = {},
        C = {},
        b = {},
        v = {},
        S = {},
        R = {},
        L = {},
        E = {},
        k = {},
        I = {},
        T = {},
        D = {},
        x = {},
        $ = {},
        P = {},
        N = {},
        M = {},
        w = {},
        A = {},
        F = {},
        O = {},
        B = {},
        W = {},
        q = {},
        U = {},
        V = {},
        H = {},
        G = {},
        z = {},
        j = {},
        K = {},
        Q = {},
        X = {},
        Y = {},
        J = {},
        Z = {},
        ee = {},
        te = {},
        ne = {},
        re = {},
        oe = {},
        ae = {},
        ie = {},
        le = {};
    s.name = "MinosMessageMetadata", s.internalSpec = {
        mekId: [1, (e = o("WAProtoConst")).FLAGS.REQUIRED | e.TYPES.BYTES],
        timestamp: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64],
        messageId: [3, e.FLAGS.REQUIRED | e.TYPES.STRING],
        threadId: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, u.name = "MinosClientConfig", u.internalSpec = {
        preferredMessageEncryptionVersion: [1, e.FLAGS.REQUIRED | e.TYPES.INT32],
        preferredMekEncryptionVersion: [2, e.FLAGS.REQUIRED | e.TYPES.INT32]
    }, c.name = "MinosEncryptAndSignMessageInput", c.internalSpec = {
        transportSigningSk: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mek: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        plaintext: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        metadata: [4, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, s],
        transportSigningPk: [5, e.TYPES.BYTES],
        conf: [6, e.TYPES.MESSAGE, u]
    }, d.name = "MinosEncryptAndSignMessageResult", d.internalSpec = {
        ciphertext: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        signature: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        version: [3, e.FLAGS.REQUIRED | e.TYPES.INT32]
    }, m.name = "MinosDecryptAndVerifyMessageInput", m.internalSpec = {
        transportSigningPk: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mek: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        encryptedMessageCiphertext: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        encryptedMessageSignature: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        metadata: [5, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, s],
        messageEncryptionVersion: [6, e.TYPES.INT32],
        conf: [7, e.TYPES.MESSAGE, u]
    }, p.name = "MinosDecryptAndVerifyMessageResult", p.internalSpec = {
        plaintext: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, _.name = "MekBundle", _.internalSpec = {
        key: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mekId: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        rosterHash: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, f.name = "GenerateMekInput", f.internalSpec = {
        epochHeads: [1, e.FLAGS.REPEATED | e.TYPES.BYTES]
    }, g.name = "GenerateMekResult", g.internalSpec = {
        mek: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, _]
    }, h.name = "GenerateMekRosterHashInput", h.internalSpec = {
        epochHeads: [1, e.FLAGS.REPEATED | e.TYPES.BYTES]
    }, y.name = "GenerateMekRosterHashResult", y.internalSpec = {
        rosterHash: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, C.name = "EncryptMekForDistributionInput", C.internalSpec = {
        senderEpochHead: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        toMailboxPk: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        fromKeypair: [3, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, b],
        mek: [4, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, _],
        toEpochHead: [5, e.TYPES.BYTES],
        conf: [6, e.TYPES.MESSAGE, u]
    }, b.name = "EncryptMekForDistributionInput$MailboxAuthKP", b.internalSpec = {
        sk: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        pk: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, v.name = "EncryptMekForDistributionResult", v.internalSpec = {
        ciphertext: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        version: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64]
    }, S.name = "DecryptMekForDistributionInput", S.internalSpec = {
        toMailboxSk: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        fromPk: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mekId: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        senderEpochHead: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        rosterHash: [5, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        ciphertext: [6, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        toEpochHead: [7, e.TYPES.BYTES],
        mekEncryptionVersion: [8, e.TYPES.INT32],
        conf: [9, e.TYPES.MESSAGE, u]
    }, R.name = "DecryptMekForDistributionResult", R.internalSpec = {
        success: [1, e.TYPES.MESSAGE, L],
        errorMessage: [2, e.TYPES.STRING],
        __oneofs__: {
            result: ["success", "errorMessage"]
        }
    }, L.name = "DecryptMekForDistributionSuccess", L.internalSpec = {
        mek: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, E.name = "EncryptMeksForDistributionFromTransportSenderInput", E.internalSpec = {
        mek: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, _],
        transportSigningKp: [2, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, k],
        recipientMailboxEncryptionPks: [3, e.FLAGS.REPEATED | e.TYPES.BYTES],
        recipientEpochHeads: [4, e.FLAGS.REPEATED | e.TYPES.BYTES],
        conf: [5, e.TYPES.MESSAGE, u]
    }, k.name = "EncryptMeksForDistributionFromTransportSenderInput$TransportSigningKP", k.internalSpec = {
        sk: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        pk: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, I.name = "EncryptMeksForDistributionFromTransportSenderResult", I.internalSpec = {
        encryptedMeks: [1, e.FLAGS.REPEATED | e.TYPES.BYTES],
        ephemeralEncryptionPk: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        signingPk: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        signature: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        version: [5, e.FLAGS.REQUIRED | e.TYPES.UINT64]
    }, T.name = "DecryptMekForDistributionFromTransportSenderInput", T.internalSpec = {
        mekDistribution: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, D],
        mekId: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        rosterHash: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        recipientEncSk: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        version: [5, e.FLAGS.REQUIRED | e.TYPES.UINT64],
        conf: [6, e.TYPES.MESSAGE, u]
    }, D.name = "DecryptMekForDistributionFromTransportSenderInput$TransportSenderMEKDistributionSingleRecipient", D.internalSpec = {
        encryptedMek: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        ephemeralEncryptionPk: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        signingPk: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        signature: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        recipientEpochHead: [5, e.TYPES.BYTES]
    }, x.name = "DecryptMekForDistributionFromTransportSenderResult", x.internalSpec = {
        success: [1, e.TYPES.MESSAGE, $],
        errorMessage: [2, e.TYPES.STRING],
        __oneofs__: {
            result: ["success", "errorMessage"]
        }
    }, $.name = "DecryptMekForDistributionFromTransportSenderSuccess", $.internalSpec = {
        mek: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, P.name = "WrapTransportSigningPublicKeyInput", P.internalSpec = {
        keyBytes: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, N.name = "WrapTransportSigningPublicKeyResult", N.internalSpec = {
        prefixedKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, M.name = "WrapTransportSigningSecretKeyInput", M.internalSpec = {
        keyBytes: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, w.name = "WrapTransportSigningSecretKeyResult", w.internalSpec = {
        prefixedKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, A.name = "DeriveMailboxSigningKeypairInput", A.internalSpec = {
        exportRootKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        epochNumber: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64]
    }, F.name = "DeriveMailboxSigningKeypairResult", F.internalSpec = {
        mailboxSigningPublicKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mailboxSigningPrivateKey: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, O.name = "DeriveMailboxEncryptionKeypairInput", O.internalSpec = {
        exportRootKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        epochNumber: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64]
    }, B.name = "DeriveMailboxEncryptionKeypairResult", B.internalSpec = {
        mailboxEncryptionPublicKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mailboxEncryptionPrivateKey: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, W.name = "DeriveMailboxAuthKeypairInput", W.internalSpec = {
        exportRootKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        epochNumber: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64]
    }, q.name = "DeriveMailboxAuthKeypairResult", q.internalSpec = {
        mailboxAuthPublicKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mailboxAuthPrivateKey: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, U.name = "DeriveAttachmentAccessTokenSecretInput", U.internalSpec = {
        mediaKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, V.name = "DeriveAttachmentAccessTokenSecretResult", V.internalSpec = {
        attachmentAccessTokenSecret: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, H.name = "DeriveAttachmentPrimaryKeySecretInput", H.internalSpec = {
        mediaKey: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, G.name = "DeriveAttachmentPrimaryKeySecretResult", G.internalSpec = {
        attachmentPrimaryKeySecret: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, z.name = "EpochPublicData", z.internalSpec = {
        epochNumber: [1, e.FLAGS.REQUIRED | e.TYPES.UINT64],
        userFbid: [2, e.FLAGS.REQUIRED | e.TYPES.STRING],
        mailboxSigningPk: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mailboxEncryptionPk: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        mailboxAuthPk: [5, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        previousEpochHead: [6, e.TYPES.BYTES]
    }, j.name = "EpochSignatures", j.internalSpec = {
        selfSignature: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        prevSignature: [2, e.TYPES.BYTES]
    }, K.name = "MinosSignedEpoch", K.internalSpec = {
        epochPublicData: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, z],
        signatures: [2, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, j],
        epochHead: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, Q.name = "MinosOpenInitialEpochInput", Q.internalSpec = {
        userFbid: [1, e.FLAGS.REQUIRED | e.TYPES.STRING],
        epochNumber: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64],
        exportRootKey: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, X.name = "MinosOpenInitialEpochResult", X.internalSpec = {
        minosSignedEpoch: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, K]
    }, Y.name = "MinosOpenEpochInput", Y.internalSpec = {
        userFbid: [1, e.FLAGS.REQUIRED | e.TYPES.STRING],
        epochNumber: [2, e.FLAGS.REQUIRED | e.TYPES.UINT64],
        exportRootKey: [3, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        previousExportRootKey: [4, e.FLAGS.REQUIRED | e.TYPES.BYTES],
        previousEpochNumber: [5, e.FLAGS.REQUIRED | e.TYPES.UINT64],
        previousEpochHead: [6, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, J.name = "MinosOpenEpochResult", J.internalSpec = {
        minosSignedEpoch: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, K]
    }, Z.name = "MinosValidateEpochInput", Z.internalSpec = {
        epochPublicData: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, z],
        previousEpochPublicData: [2, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, z],
        signatures: [3, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, j]
    }, ee.name = "MinosValidateEpochResult", ee.internalSpec = {
        valid: [1, e.TYPES.BOOL],
        errorMessage: [2, e.TYPES.STRING],
        __oneofs__: {
            result: ["valid", "errorMessage"]
        }
    }, te.name = "MinosVerifySingleEpochInput", te.internalSpec = {
        epochPublicData: [1, e.FLAGS.REQUIRED | e.TYPES.MESSAGE, z],
        signature: [2, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, ne.name = "MinosVerifySingleEpochResult", ne.internalSpec = {
        valid: [1, e.FLAGS.REQUIRED | e.TYPES.BOOL]
    }, re.name = "MinosThreadIdFromOneToOneThreadInput", re.internalSpec = {
        actThreadId: [1, e.FLAGS.REQUIRED | e.TYPES.STRING],
        selfFbid: [2, e.FLAGS.REQUIRED | e.TYPES.STRING]
    }, oe.name = "MinosThreadIdFromOneToOneThreadResult", oe.internalSpec = {
        threadId: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, ae.name = "MinosThreadIdFromActThreadIdInput", ae.internalSpec = {
        actThreadId: [1, e.FLAGS.REQUIRED | e.TYPES.STRING]
    }, ie.name = "MinosThreadIdFromActThreadIdResult", ie.internalSpec = {
        threadId: [1, e.FLAGS.REQUIRED | e.TYPES.BYTES]
    }, le.name = "MinosCommand", le.internalSpec = {
        encryptAndSignMessage: [1, e.TYPES.MESSAGE, c],
        decryptAndVerifyMessage: [2, e.TYPES.MESSAGE, m],
        generateMek: [3, e.TYPES.MESSAGE, f],
        generateMekRosterHash: [4, e.TYPES.MESSAGE, h],
        encryptMekForDistribution: [5, e.TYPES.MESSAGE, C],
        decryptMekForDistribution: [6, e.TYPES.MESSAGE, S],
        encryptMeksForDistributionFromTransportSender: [7, e.TYPES.MESSAGE, E],
        decryptMekForDistributionFromTransportSender: [8, e.TYPES.MESSAGE, T],
        wrapTransportSigningPublicKey: [9, e.TYPES.MESSAGE, P],
        wrapTransportSigningSecretKey: [10, e.TYPES.MESSAGE, M],
        deriveMailboxSigningKeypair: [11, e.TYPES.MESSAGE, A],
        deriveMailboxEncryptionKeypair: [12, e.TYPES.MESSAGE, O],
        deriveMailboxAuthKeypair: [13, e.TYPES.MESSAGE, W],
        deriveAttachmentAccessTokenSecret: [14, e.TYPES.MESSAGE, U],
        deriveAttachmentPrimaryKeySecret: [15, e.TYPES.MESSAGE, H],
        minosOpenInitialEpoch: [16, e.TYPES.MESSAGE, Q],
        minosOpenEpoch: [17, e.TYPES.MESSAGE, Y],
        minosValidateEpoch: [18, e.TYPES.MESSAGE, Z],
        minosVerifySingleEpoch: [19, e.TYPES.MESSAGE, te],
        minosThreadIdFromOneToOneThread: [20, e.TYPES.MESSAGE, re],
        minosThreadIdFromActThreadId: [21, e.TYPES.MESSAGE, ae],
        __oneofs__: {
            commandInput: ["encryptAndSignMessage", "decryptAndVerifyMessage", "generateMek", "generateMekRosterHash", "encryptMekForDistribution", "decryptMekForDistribution", "encryptMeksForDistributionFromTransportSender", "decryptMekForDistributionFromTransportSender", "wrapTransportSigningPublicKey", "wrapTransportSigningSecretKey", "deriveMailboxSigningKeypair", "deriveMailboxEncryptionKeypair", "deriveMailboxAuthKeypair", "deriveAttachmentAccessTokenSecret", "deriveAttachmentPrimaryKeySecret", "minosOpenInitialEpoch", "minosOpenEpoch", "minosValidateEpoch", "minosVerifySingleEpoch", "minosThreadIdFromOneToOneThread", "minosThreadIdFromActThreadId"]
        }
    }, l.MinosMessageMetadataSpec = s, l.MinosClientConfigSpec = u, l.MinosEncryptAndSignMessageInputSpec = c, l.MinosEncryptAndSignMessageResultSpec = d, l.MinosDecryptAndVerifyMessageInputSpec = m, l.MinosDecryptAndVerifyMessageResultSpec = p, l.MekBundleSpec = _, l.GenerateMekInputSpec = f, l.GenerateMekResultSpec = g, l.GenerateMekRosterHashInputSpec = h, l.GenerateMekRosterHashResultSpec = y, l.EncryptMekForDistributionInputSpec = C, l.EncryptMekForDistributionInput$MailboxAuthKPSpec = b, l.EncryptMekForDistributionResultSpec = v, l.DecryptMekForDistributionInputSpec = S, l.DecryptMekForDistributionResultSpec = R, l.DecryptMekForDistributionSuccessSpec = L, l.EncryptMeksForDistributionFromTransportSenderInputSpec = E, l.EncryptMeksForDistributionFromTransportSenderInput$TransportSigningKPSpec = k, l.EncryptMeksForDistributionFromTransportSenderResultSpec = I, l.DecryptMekForDistributionFromTransportSenderInputSpec = T, l.DecryptMekForDistributionFromTransportSenderInput$TransportSenderMEKDistributionSingleRecipientSpec = D, l.DecryptMekForDistributionFromTransportSenderResultSpec = x, l.DecryptMekForDistributionFromTransportSenderSuccessSpec = $, l.WrapTransportSigningPublicKeyInputSpec = P, l.WrapTransportSigningPublicKeyResultSpec = N, l.WrapTransportSigningSecretKeyInputSpec = M, l.WrapTransportSigningSecretKeyResultSpec = w, l.DeriveMailboxSigningKeypairInputSpec = A, l.DeriveMailboxSigningKeypairResultSpec = F, l.DeriveMailboxEncryptionKeypairInputSpec = O, l.DeriveMailboxEncryptionKeypairResultSpec = B, l.DeriveMailboxAuthKeypairInputSpec = W, l.DeriveMailboxAuthKeypairResultSpec = q, l.DeriveAttachmentAccessTokenSecretInputSpec = U, l.DeriveAttachmentAccessTokenSecretResultSpec = V, l.DeriveAttachmentPrimaryKeySecretInputSpec = H, l.DeriveAttachmentPrimaryKeySecretResultSpec = G, l.EpochPublicDataSpec = z, l.EpochSignaturesSpec = j, l.MinosSignedEpochSpec = K, l.MinosOpenInitialEpochInputSpec = Q, l.MinosOpenInitialEpochResultSpec = X, l.MinosOpenEpochInputSpec = Y, l.MinosOpenEpochResultSpec = J, l.MinosValidateEpochInputSpec = Z, l.MinosValidateEpochResultSpec = ee, l.MinosVerifySingleEpochInputSpec = te, l.MinosVerifySingleEpochResultSpec = ne, l.MinosThreadIdFromOneToOneThreadInputSpec = re, l.MinosThreadIdFromOneToOneThreadResultSpec = oe, l.MinosThreadIdFromActThreadIdInputSpec = ae, l.MinosThreadIdFromActThreadIdResultSpec = ie, l.MinosCommandSpec = le
}), 98)