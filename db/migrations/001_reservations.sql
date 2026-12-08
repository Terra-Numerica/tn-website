-- Portail de réservation Terra Numerica : comptes, sessions, créneaux, réservations.
-- Principes : identifiants non devinables (uuid), jetons stockés uniquement sous forme de hachage,
-- suppression en cascade pour garantir l'effacement complet des données personnelles (RGPD).

create table users (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  password_hash text not null,
  first_name text not null,
  last_name text not null,
  phone text,
  role text not null default 'user' check (role in ('user', 'admin')),
  email_verified_at timestamptz,
  -- Secret TOTP chiffré (AES-256-GCM) ; jamais stocké en clair.
  totp_secret_enc text,
  totp_enabled_at timestamptz,
  -- Dernier pas TOTP accepté, pour refuser le rejeu d'un même code.
  totp_last_step bigint,
  privacy_accepted_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint users_email_lower check (email = lower(email)),
  constraint users_email_len check (char_length(email) between 3 and 254),
  constraint users_names_len check (char_length(first_name) between 1 and 80 and char_length(last_name) between 1 and 80)
);
create unique index users_email_key on users (email);

create table sessions (
  -- SHA-256 du jeton envoyé dans le cookie : une fuite de la base ne donne pas de session utilisable.
  token_hash bytea primary key,
  user_id uuid not null references users (id) on delete cascade,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null,
  -- Pour un admin : vrai seulement après validation du second facteur.
  mfa_verified boolean not null default false
);
create index sessions_user_idx on sessions (user_id);
create index sessions_expires_idx on sessions (expires_at);

create table email_tokens (
  token_hash bytea primary key,
  user_id uuid not null references users (id) on delete cascade,
  purpose text not null check (purpose in ('verify_email', 'reset_password')),
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index email_tokens_user_idx on email_tokens (user_id, purpose);

create table slots (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  description text check (description is null or char_length(description) <= 1000),
  location text not null default 'Terra Numerica Sophia, 18 rue Frédéric Mistral, 06560 Valbonne',
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  capacity integer not null check (capacity between 1 and 500),
  min_age integer check (min_age is null or min_age between 0 and 99),
  created_at timestamptz not null default now(),
  created_by uuid references users (id) on delete set null,
  constraint slots_time_order check (ends_at > starts_at)
);
create index slots_starts_idx on slots (starts_at);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  slot_id uuid not null references slots (id) on delete cascade,
  user_id uuid not null references users (id) on delete cascade,
  seats integer not null check (seats between 1 and 10),
  -- Liste des participants : [{ "firstName", "lastName", "age" }] (âge facultatif, utile pour les enfants).
  participants jsonb not null,
  created_at timestamptz not null default now(),
  constraint bookings_one_per_slot unique (slot_id, user_id),
  constraint bookings_participants_count check (jsonb_typeof(participants) = 'array' and jsonb_array_length(participants) = seats)
);
create index bookings_user_idx on bookings (user_id);

-- Limitation de débit (connexion, inscription, mot de passe oublié…), partagée entre instances serverless.
create table rate_limits (
  key text primary key,
  count integer not null,
  reset_at timestamptz not null
);

-- Journal des actions d'administration (traçabilité RGPD). Ne contient pas de données personnelles
-- en clair au-delà de l'identifiant de la personne concernée.
create table audit_log (
  id bigserial primary key,
  actor_id uuid references users (id) on delete set null,
  action text not null,
  target_type text,
  target_id uuid,
  created_at timestamptz not null default now()
);
create index audit_log_created_idx on audit_log (created_at);
