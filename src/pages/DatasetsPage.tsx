import { Plus, Upload } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { datasets } from "../data/mock";
import "./SharedPages.css";

export function DatasetsPage() {
  return (
    <div>
      <PageHeader
        title="评测集"
        description="管理单轮、多轮与工具调用评测数据，支持版本与标签。"
        actions={
          <>
            <button type="button" className="secondary-btn">
              <Upload size={16} />
              导入
            </button>
            <button type="button" className="primary-btn">
              <Plus size={16} />
              新建评测集
            </button>
          </>
        }
      />
      <div className="card-grid">
        {datasets.map((ds) => (
          <article key={ds.id} className="resource-card">
            <div className="resource-top">
              <h3>{ds.name}</h3>
              <span className="type-pill">{ds.type}</span>
            </div>
            <p>{ds.cases.toLocaleString()} 条样本</p>
            <div className="tag-row">
              {ds.tags.map((t) => (
                <span key={t} className="soft-tag">
                  {t}
                </span>
              ))}
            </div>
            <footer>更新于 {ds.updatedAt}</footer>
          </article>
        ))}
      </div>
    </div>
  );
}
