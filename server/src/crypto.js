const { createHmac } = require("node:crypto")

const HMAC_SECRET = "a-secret"

function createToken(data) {
    const data_encoded = Buffer.from(JSON.stringify(data))

    const hmac = createHmac('sha256', HMAC_SECRET)
    hmac.update(data_encoded)
    const data_signature = hmac.digest('base64')

    return data_encoded.toString("base64") + "." + data_signature
}

function verifyToken(token) {
    const {data_base64, data_signature} = token.split(".")

    console.log(data_signature)
    console.log(data_base64)


    const data_encoded = Buffer.from(data_base64, "base64")

    const hmac = createHmac('sha256', HMAC_SECRET)
    hmac.update(data_encoded)

    if (hmac.digest('base64') !== data_signature) {
        return
    }

    return JSON.parse(data_encoded.toString("utf-8"))
}

module.exports = {
    createToken,
    verifyToken
}