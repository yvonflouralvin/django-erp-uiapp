import { NextRequest, NextResponse } from 'next/server'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: "postgres://postgres:postgres@prod_postgres:5432/isp_saas_cd",
})

export async function GET(req: NextRequest) {
  return handle(req)
}

export async function POST(req: NextRequest) {
  return handle(req)
}

async function handle(req: NextRequest) {
  const contentType = req.headers.get('content-type') || ''
  let body: any = null
  let rawBody: string | null = null

  try {
    if (contentType.includes('application/json')) {
      body = await req.json()
    } else if (contentType.includes('multipart/form-data')) {
      const form = await req.formData()
      body = Object.fromEntries(form.entries())
    } else if (contentType.includes('application/x-www-form-urlencoded')) {
      rawBody = await req.text()
      body = Object.fromEntries(new URLSearchParams(rawBody))
    } else {
      rawBody = await req.text()
    }
  } catch {
    rawBody = 'BODY_PARSE_ERROR'
  }

  await pool.query(
    `
    insert into api_event_logs
    (endpoint, method, headers, query_params, body, raw_body, ip, user_agent)
    values ($1,$2,$3,$4,$5,$6,$7,$8)
    `,
    [
      '/api/apps/notification/new-paiment',
      req.method,
      JSON.stringify(Object.fromEntries(req.headers.entries())),
      JSON.stringify(Object.fromEntries(req.nextUrl.searchParams.entries())),
      body ? JSON.stringify(body) : null,
      rawBody,
      req.headers.get('x-forwarded-for'),
      req.headers.get('user-agent'),
    ]
  )

  return NextResponse.json({ status: 'ok' })
}
