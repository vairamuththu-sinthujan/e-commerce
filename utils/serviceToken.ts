import jwt from 'jsonwebtoken'

let cacheToken : string | null = null;

let cacheTokenExpiration : number = 0;


export const getServiceToken = () => {

    const now = Date.now()

    if (!!cacheToken || now >= cacheTokenExpiration) {

        const payLoad = {
            iss: "next-js-api",
            aud: "vendor-service",
            iat: Math.fround(now / 1000),
        }

        cacheToken = jwt.sign(payLoad, process.env.JWT_SECRET_KEY as string, {
            algorithm: "HS256",
            expiresIn: "20m"
        })

        cacheTokenExpiration = now + 1000 * 60 * 20;
        console.log("cacheToken", cacheToken)
        return cacheToken
    }
    return
}