-- Gradify Life records in the learner's record (kit/life/model.js, docs/product/LIFEOS.md): one entry per record,
-- kind 'life', so tasks, bills, habits, people, trips and the rest of a learner's LifeOS follow them to every device
-- the way their tags and folders do. The emergency vault is stored here only as AES-GCM ciphertext (kit/life/vault.js);
-- its passphrase never leaves the device. Row-level security is unchanged: each learner reads and writes only their own.
--
-- Changes one check constraint on public.learner_state: the kinds it accepts gain 'life'. Every existing row already
-- passes the new check (it only adds a kind). Changes no row, column, policy, function or trigger.
-- To undo: delete the 'life' rows, then drop the constraint and add it again without 'life'.

alter table public.learner_state drop constraint if exists learner_state_kind_check, add constraint learner_state_kind_check check (kind in ('pin', 'tab', 'activity', 'link', 'collection', 'collitem', 'note', 'mistake', 'sched', 'tag', 'life'));
