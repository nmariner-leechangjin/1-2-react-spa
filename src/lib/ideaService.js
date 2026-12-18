import { requireSupabase } from './supabase';

const TABLE = 'menu_ideas';

function wrapError(error, fallback) {
  const detail = error?.message ? ` (${error.message})` : '';
  return new Error(`${fallback}${detail}`);
}

function toPayload(values) {
  return {
    title: values.title.trim(),
    category: values.category,
    price: Number(values.price),
    cost: Number(values.cost),
    status: values.status,
    description: values.description.trim(),
  };
}

/** 전체 아이디어 목록 (최신순) */
export async function fetchIdeas() {
  const client = requireSupabase();
  const { data, error } = await client
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw wrapError(error, '아이디어 목록을 불러오지 못했습니다.');
  return data ?? [];
}

/** 아이디어 상세 (없으면 null) */
export async function fetchIdeaById(id) {
  const client = requireSupabase();
  const { data, error } = await client
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw wrapError(error, '아이디어를 불러오지 못했습니다.');
  return data;
}

/** 새 아이디어 등록 */
export async function createIdea(values, userId = null) {
  const client = requireSupabase();
  const { data, error } = await client
    .from(TABLE)
    .insert({ ...toPayload(values), user_id: userId })
    .select()
    .single();

  if (error) throw wrapError(error, '아이디어를 등록하지 못했습니다.');
  return data;
}

/** 기존 아이디어 수정 */
export async function updateIdea(id, values) {
  const client = requireSupabase();
  const { data, error } = await client
    .from(TABLE)
    .update({ ...toPayload(values), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw wrapError(error, '아이디어를 수정하지 못했습니다.');
  return data;
}

/** 아이디어 삭제 */
export async function deleteIdea(id) {
  const client = requireSupabase();
  const { error } = await client.from(TABLE).delete().eq('id', id);

  if (error) throw wrapError(error, '아이디어를 삭제하지 못했습니다.');
  return true;
}
