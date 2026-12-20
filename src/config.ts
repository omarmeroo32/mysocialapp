export const port = process.env.port

export const mongo = process.env.Db_Mongo_UrL as string


export const passwerd = process.env.passwerd_Redos as string
export const username = process.env.username_Redis as string
export const host = process.env.host_Redis
export const ports = process.env.port_Redis

export const emailUser = process.env.EMAIL
export const emailPass = process.env.PASS_EMAIL

export const ACCESS = process.env.ACCESS_TOKEN_SECRIT as string
export const REFRESH = process.env.REFRESHTOKEN_TOKEN_SECRIT as string

/// R2 CLOUDE
export const ACCESSR2 = process.env.ACCESS_TOKEN as string
export const SECRETKEY = process.env.ACCESS_TOKEN_SECRET_KEY as string
export const END = process.env.END_POINT as string
export const PAPLIC = process.env.PAUBLIC_URL as string
export const BUket = process.env.BUCET_NAME

export const APPLICATION_NAME = process.env.APPLICATION_NAME as string

////////////////// aws
export const REGIAN = process.env.REGIAN as string
export const BUCKUP_NAME = process.env.BUCKUP_NAME as string
export const ACCESS_KEY = process.env.ACCESS_KEY as string
export const SECRIT_ACCESS_KEY = process.env.SECRIT_ACCESS_KEY as string
export const APPLICTION_NAME = process.env.APPLICTION_NAME as string
//buffer 
export const Buffers = process.env.Buffer as string