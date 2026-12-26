-- Umami 3.4.1 on the isolated website analytics database. Run with psql -XqAt
-- and a SELECT-only account. No session IDs or free-form values leave the DB.
BEGIN READ ONLY;
SET LOCAL TIME ZONE 'America/Los_Angeles';
SET LOCAL statement_timeout = '15s';
SET LOCAL lock_timeout = '2s';

WITH site AS (
  SELECT website_id FROM website
  WHERE domain = 'liftag.fit' AND deleted_at IS NULL
), events AS (
  SELECT e.event_name,
    max(d.string_value) FILTER (WHERE d.data_key = 'locale') AS locale,
    max(d.string_value) FILTER (WHERE d.data_key = 'channel') AS channel,
    max(d.string_value) FILTER (WHERE d.data_key = 'variant') AS variant
  FROM site
  JOIN website_event e USING (website_id)
  JOIN event_data d ON d.website_event_id = e.event_id AND d.website_id = e.website_id
  WHERE e.hostname = 'liftag.fit'
    AND e.url_path IN ('/dev', '/sk/dev', '/dev/gym-software-guide', '/sk/dev/gym-software-guide',
                       '/dev/gym-api', '/sk/dev/gym-api')
    AND e.created_at >= current_date - 31 AND e.created_at < current_date - 3
    AND e.event_name IN ('dev_view', 'dev_brief_start', 'dev_brief_sent')
    AND d.data_key IN ('locale', 'channel', 'variant')
  GROUP BY e.event_id, e.event_name
  HAVING count(*) = 3
), totals AS (
  SELECT locale, channel, variant,
    count(*) FILTER (WHERE event_name = 'dev_view') AS views,
    count(*) FILTER (WHERE event_name = 'dev_brief_start') AS starts,
    count(*) FILTER (WHERE event_name = 'dev_brief_sent') AS sent
  FROM events
  WHERE locale IN ('en', 'sk')
    AND ((channel IN ('linkedin', 'facebook', 'newsletter') AND variant IN ('member', 'staff', 'sync', 'access', 'decision'))
         OR (channel = 'unattributed' AND variant = 'none'))
  GROUP BY locale, channel, variant
)
SELECT json_build_object(
  'startDate', current_date - 31,
  'endDate', current_date - 4,
  'rows', COALESCE((SELECT json_agg(t ORDER BY locale, channel, variant) FROM totals t), '[]'::json)
)
WHERE (SELECT count(*) FROM site) = 1;
COMMIT;
