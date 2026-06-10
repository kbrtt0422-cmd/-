import { fetchProjects } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import { formatCurrency, formatDate } from "../lib/format";
import { projectStatusColors, projectStatusLabels } from "../lib/labels";
import Badge from "../components/Badge";

export default function Projects() {
  const { data, loading, error } = useFetch(fetchProjects);

  if (loading) {
    return <p className="text-sm text-slate-400">読み込み中...</p>;
  }

  if (error || !data) {
    return <p className="text-sm text-red-500">データの取得に失敗しました: {error}</p>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-800">案件</h2>
        <p className="mt-1 text-sm text-slate-500">{data.length}件の案件があります。</p>
      </div>

      {data.length === 0 ? (
        <p className="text-sm text-slate-400">案件がありません。</p>
      ) : (
        <ul className="space-y-3">
          {data.map((project) => (
            <li key={project.id} className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-800">{project.name}</p>
                  {project.client && <p className="mt-0.5 text-xs text-slate-500">{project.client}</p>}
                </div>
                <Badge label={projectStatusLabels[project.status]} className={projectStatusColors[project.status]} />
              </div>

              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                {project.startDate && <span>開始: {formatDate(project.startDate)}</span>}
                {project.deadline && <span>納期: {formatDate(project.deadline)}</span>}
                {project.budget !== null && <span>予算: {formatCurrency(project.budget)}</span>}
              </div>

              {project.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} label={`#${tag}`} className="bg-slate-50 text-slate-500" />
                  ))}
                </div>
              )}

              {project.body && <p className="mt-2 whitespace-pre-line text-sm text-slate-600">{project.body}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
