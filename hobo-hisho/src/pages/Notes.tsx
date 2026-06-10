import { fetchNotes } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import { formatDate } from "../lib/format";
import Badge from "../components/Badge";

export default function Notes() {
  const { data, loading, error } = useFetch(fetchNotes);

  if (loading) {
    return <p className="text-sm text-slate-400">読み込み中...</p>;
  }

  if (error || !data) {
    return <p className="text-sm text-red-500">データの取得に失敗しました: {error}</p>;
  }

  const sorted = [...data].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-800">メモ</h2>
        <p className="mt-1 text-sm text-slate-500">{data.length}件のメモがあります。</p>
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-slate-400">メモがありません。</p>
      ) : (
        <ul className="space-y-3">
          {sorted.map((note) => (
            <li key={note.id} className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-slate-800">{note.title}</p>
                {note.createdAt && (
                  <span className="shrink-0 text-xs text-slate-400">{formatDate(note.createdAt)}</span>
                )}
              </div>

              {(note.project || note.tags.length > 0) && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {note.project && <Badge label={note.project} className="bg-violet-100 text-violet-700" />}
                  {note.tags.map((tag) => (
                    <Badge key={tag} label={`#${tag}`} className="bg-slate-50 text-slate-500" />
                  ))}
                </div>
              )}

              {note.body && <p className="mt-2 whitespace-pre-line text-sm text-slate-600">{note.body}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
