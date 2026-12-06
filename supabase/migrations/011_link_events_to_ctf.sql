-- Optionally link a club event to the CTF competition it hosts.
-- Existing events stay unlinked, and deleting a competition keeps its events.
-- The constraint name is referenced by utils/events/ctf.js
-- (ctf_competitions!events_ctf_competition_id_fkey), so keep it stable.

ALTER TABLE public.events
ADD COLUMN IF NOT EXISTS ctf_competition_id UUID;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'events_ctf_competition_id_fkey'
      AND conrelid = 'public.events'::regclass
  ) THEN
    ALTER TABLE public.events
    ADD CONSTRAINT events_ctf_competition_id_fkey
      FOREIGN KEY (ctf_competition_id)
      REFERENCES public.ctf_competitions (id)
      ON DELETE SET NULL;
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS events_ctf_competition_id_idx
  ON public.events (ctf_competition_id);

COMMENT ON COLUMN public.events.ctf_competition_id IS
  'Optional CTF competition hosted at this event';

-- Let PostgREST see the new column and relationship without a restart.
NOTIFY pgrst, 'reload schema';
