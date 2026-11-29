// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other.
import getRawBody = require('..')
import type { Encoding, GetRawBody, Options, RawBodyError } from '../src/index'
import type { Buffer } from 'node:buffer'
import type { IncomingMessage } from 'node:http'
import { Readable } from 'node:stream'

const declared: GetRawBody = getRawBody
const implemented: typeof getRawBody = null as unknown as GetRawBody
void declared
void implemented

// the namespace's types and the source's are the same types
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
const sameEncoding: Same<getRawBody.Encoding, Encoding> = true
const sameOptions: Same<getRawBody.Options, Options> = true
const sameError: Same<getRawBody.RawBodyError, RawBodyError> = true
void [sameEncoding, sameOptions, sameError]

// what raw-body 3.0.2 users write
declare const req: IncomingMessage
const stream = Readable.from(['a'])

getRawBody(req, (err: getRawBody.RawBodyError, body: Buffer) => void [err.status, body.length])
getRawBody(req, 'utf-8', (err, body: string) => void [err.type, body.length])
getRawBody(req, true, (_err, body: string) => void body)
getRawBody(req, { encoding: 'utf-8', limit: '1mb' }, (_err, body: string) => void body)
// (3.0.2's Options has no `| undefined`: with exactOptionalPropertyTypes,
// a header that may be missing is passed as `?? null`)
getRawBody(req, { length: req.headers['content-length'] ?? null, limit: 100 }, (_err, body: Buffer) => void body)
const text: Promise<string> = getRawBody(stream, { encoding: true, length: 1 })
const buf: Promise<Buffer> = getRawBody(stream)
const limited: Promise<Buffer> = getRawBody(stream, { limit: null, length: null, encoding: null })
void [text, buf, limited]

// @ts-expect-error a stream, not any object
getRawBody({})
// @ts-expect-error the body is a string or a Buffer
getRawBody(req, 'utf-8', (_err, body: number) => void body)
// @ts-expect-error without an encoding, a Buffer
const notText: Promise<string> = getRawBody(stream)
void notText
// @ts-expect-error the limit is a number or a string
getRawBody(stream, { limit: true })
