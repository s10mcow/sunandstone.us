create table if not exists inquiries (
  id bigint generated always as identity primary key,
  submission_id uuid not null unique,
  created_at timestamptz not null default now(),
  -- "production" or "preview", so test inquiries are easy to tell apart
  environment text not null,
  source text not null,
  page text not null,
  name text not null,
  email text not null,
  phone text not null,
  property_county text,
  property_address text,
  message text,
  text_consent boolean not null,
  -- the exact wording agreed to; null when the box was not ticked
  text_consent_wording text,
  -- null when the email alert has not gone out
  alerted_at timestamptz
);
