-- Migration 0003: add show_on_home column to customer_reviews
ALTER TABLE customer_reviews ADD COLUMN show_on_home INTEGER NOT NULL DEFAULT 0;
UPDATE customer_reviews SET show_on_home = 1 WHERE status = 'approved';
