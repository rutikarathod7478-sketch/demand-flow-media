import { query, withTransaction } from '../../database/pool.js';

export async function getActivePresenterProfile() {
  const res = await query(
    `SELECT id, name, voice_id, avatar_url, config, is_active, created_at, updated_at
     FROM presenter_profiles
     WHERE is_active = TRUE
     ORDER BY created_at ASC
     LIMIT 1`,
  );
  return res.rows[0] ?? null;
}

export async function listPresenterScripts(profileId: string) {
  const res = await query(
    `SELECT id, profile_id, section_key, title, script_text, voiceover_url, animation_ref, sort_order
     FROM presenter_scripts
     WHERE profile_id = $1 AND is_active = TRUE
     ORDER BY sort_order ASC`,
    [profileId],
  );
  return res.rows;
}

export async function recordPresenterInteraction(input: {
  profileId?: string | null;
  visitorId?: string | null;
  userPrompt: string;
  assistantReply: string;
  tokensUsed?: number | null;
}) {
  return withTransaction(async (client) => {
    const sessionRes = await client.query<{ id: string }>(
      `INSERT INTO presenter_sessions (profile_id, visitor_id, channel, status)
       VALUES ($1, $2, 'web', 'active')
       RETURNING id`,
      [input.profileId ?? null, input.visitorId ?? null],
    );
    const sessionId = sessionRes.rows[0]!.id;

    await client.query(
      `INSERT INTO presenter_messages (session_id, role, content)
       VALUES ($1, 'user', $2)`,
      [sessionId, input.userPrompt],
    );

    await client.query(
      `INSERT INTO presenter_messages (session_id, role, content, tokens_used)
       VALUES ($1, 'assistant', $2, $3)`,
      [sessionId, input.assistantReply, input.tokensUsed ?? null],
    );

    return { sessionId };
  });
}
