-- 002_admin_and_email.sql
-- Inquiry accept / reject from the admin panel + email bookkeeping.

ALTER TABLE inquiries DROP CONSTRAINT IF EXISTS inquiries_status_check;
ALTER TABLE inquiries ADD CONSTRAINT inquiries_status_check
    CHECK (status IN ('new', 'accepted', 'rejected', 'contacted', 'quoted', 'confirmed', 'cancelled'));

ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS admin_note TEXT;          -- reason / message sent to the customer
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS decided_at TIMESTAMPTZ;   -- when accepted / rejected
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS email_error TEXT;         -- last SMTP error, if any
