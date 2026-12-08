-- Corrections issues de l'audit de sécurité.

-- Date de dernière connexion : la purge des comptes inactifs s'appuie dessus (et non sur les sessions,
-- supprimées à leur expiration).
alter table users add column last_login_at timestamptz;
update users set last_login_at = coalesce((select max(last_seen_at) from sessions s where s.user_id = users.id), updated_at);

-- Enrôlement de la double authentification d'un administrateur : exige un code à usage unique remis hors ligne
-- (affiché par le script qui accorde les droits), et le secret en attente est lié à une seule session.
alter table users add column mfa_enroll_code_hash bytea;
alter table users add column mfa_enroll_expires_at timestamptz;
alter table users add column totp_pending_session bytea;
