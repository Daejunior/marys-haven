import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Plus,
  Trash2,
  Save,
  Download,
  Upload,
  RotateCcw,
  LogOut,
  ImagePlus,
} from 'lucide-react';
import Seo from '../components/Seo';
import {
  useCMS,
  isAdminAuthed,
  loginAdmin,
  logoutAdmin,
  exportCMS,
  importCMS,
  resetCMS,
  slugify,
  type NewsletterIssue,
} from '../lib/store';
import type { Project, Impact } from '../lib/data';

export default function Admin() {
  const [authed, setAuthed] = useState(isAdminAuthed());
  const [pass, setPass] = useState('');
  const [passError, setPassError] = useState(false);

  if (!authed) {
    return (
      <>
        <Seo title="Admin Login" description="Foundation content management." />
        <div className="flex min-h-screen items-center justify-center bg-forest px-6 py-32 text-ivory">
          <div className="w-full max-w-md">
            <p className="text-[11px] uppercase tracking-ultra text-gold">
              Foundation Studio
            </p>
            <h1 className="mt-4 font-display text-4xl">Administrator Access</h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory/70">
              Enter the studio passcode to manage newsletter issues, projects
              and impact figures.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (loginAdmin(pass)) {
                  setAuthed(true);
                } else {
                  setPassError(true);
                }
              }}
              className="mt-10 space-y-6"
            >
              <div className="flex items-center gap-3 border-b border-ivory/30 pb-3">
                <Lock size={18} className="text-gold" />
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => {
                    setPass(e.target.value);
                    setPassError(false);
                  }}
                  placeholder="Studio passcode"
                  className="w-full bg-transparent text-lg text-ivory placeholder:text-ivory/40 outline-hidden"
                />
              </div>
              {passError && (
                <p className="text-sm text-gold">Incorrect passcode. Please try again.</p>
              )}
              <button
                type="submit"
                className="w-full bg-gold px-6 py-4 text-[12px] uppercase tracking-widest font-medium text-forest transition-colors hover:bg-ivory"
              >
                Enter Studio
              </button>
              <p className="text-xs text-ivory/40">
                Demo passcode: <span className="text-ivory/70">haven2026</span>
              </p>
            </form>
          </div>
        </div>
      </>
    );
  }

  return (
    <Studio
      onLogout={() => {
        logoutAdmin();
        setAuthed(false);
      }}
    />
  );
}

/* ─────────────────────── STUDIO ─────────────────────── */

type Tab = 'newsletter' | 'projects' | 'impact' | 'backup';

function Studio({ onLogout }: { onLogout: () => void }) {
  const { data, update } = useCMS();
  const [tab, setTab] = useState<Tab>('newsletter');

  return (
    <>
      <Seo title="Admin Studio" description="Manage foundation content." />
      <div className="min-h-screen bg-ivory pt-0">
        <div className="border-b border-charcoal/10 bg-forest text-ivory">
          <div className="mx-auto flex max-w-8xl flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
            <div className="flex items-center gap-4">
              <img src="/assets/logo-seal.png" alt="" className="h-10 w-10" />
              <div>
                <p className="font-display text-lg leading-tight">Foundation Studio</p>
                <p className="text-[10px] uppercase tracking-ultra text-ivory/60">
                  Content Management
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="text-[11px] uppercase tracking-widest text-ivory/70 hover:text-ivory"
              >
                View Site ↗
              </Link>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 border border-ivory/30 px-4 py-2 text-[11px] uppercase tracking-widest hover:bg-ivory hover:text-forest"
              >
                <LogOut size={14} /> Exit
              </button>
            </div>
          </div>
        </div>

        <div className="border-b border-charcoal/10 bg-ivory">
          <div className="mx-auto flex max-w-8xl gap-8 overflow-x-auto px-6 md:px-10">
            {(
              [
                ['newsletter', 'Newsletter Issues'],
                ['projects', 'Projects'],
                ['impact', 'Impact Numbers'],
                ['backup', 'Backup & Restore'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`shrink-0 border-b-2 py-4 text-[12px] uppercase tracking-widest transition-colors ${
                  tab === key
                    ? 'border-forest text-forest'
                    : 'border-transparent text-stone hover:text-charcoal'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-8xl px-6 py-12 md:px-10">
          {tab === 'newsletter' && (
            <NewsletterManager
              issues={data.newsletter}
              onChange={(next) => update({ ...data, newsletter: next })}
            />
          )}
          {tab === 'projects' && (
            <ProjectsManager
              projects={data.projects}
              onChange={(next) => update({ ...data, projects: next })}
            />
          )}
          {tab === 'impact' && (
            <ImpactManager
              impact={data.impact}
              onChange={(next) => update({ ...data, impact: next })}
            />
          )}
          {tab === 'backup' && <BackupManager />}
        </div>
      </div>
    </>
  );
}

/* ─────────────────────── NEWSLETTER MANAGER ─────────────────────── */

function NewsletterManager({
  issues,
  onChange,
}: {
  issues: NewsletterIssue[];
  onChange: (next: NewsletterIssue[]) => void;
}) {
  const [editing, setEditing] = useState<NewsletterIssue | null>(null);

  function createNew() {
    const now = new Date();
    const issue: NewsletterIssue = {
      slug: 'new-issue-' + now.getTime(),
      title: 'Untitled Newsletter Issue',
      subtitle: '',
      category: 'Updates',
      date: now.toISOString().slice(0, 10),
      readMinutes: 3,
      excerpt: '',
      image: '/assets/community-students-wide.jpg',
      imageAlt: 'Foundation update',
      body: ['Write your opening paragraph here.'],
      pullQuote: '',
      takeaways: [],
      ctaLabel: 'Support Our Mission',
      ctaUrl: '/volunteer',
      isPlaceholder: false,
      status: 'draft',
      featured: false,
      updatedAt: now.toISOString(),
    };
    onChange([issue, ...issues]);
    setEditing(issue);
  }

  function saveIssue(updated: NewsletterIssue) {
    const normalized = {
      ...updated,
      slug: updated.slug || slugify(updated.title),
      updatedAt: new Date().toISOString(),
    };
    const next = issues.map((i) => (i.slug === editing?.slug ? normalized : i));
    onChange(next);
    setEditing(normalized);
  }

  function deleteIssue(slug: string) {
    if (!confirm('Delete this newsletter issue?')) return;
    onChange(issues.filter((i) => i.slug !== slug));
    if (editing?.slug === slug) setEditing(null);
  }

  if (editing) {
    return (
      <IssueEditor
        issue={editing}
        onSave={saveIssue}
        onBack={() => setEditing(null)}
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl">Newsletter Issues</h2>
          <p className="mt-2 text-sm text-stone">
            Write structured issues like a LinkedIn newsletter — title,
            subtitle, cover image, body, pull quote, takeaways and CTA.
          </p>
        </div>
        <button
          onClick={createNew}
          className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-[12px] uppercase tracking-widest text-ivory hover:bg-forest-700"
        >
          <Plus size={16} /> New Issue
        </button>
      </div>

      <div className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">
        {issues.map((issue) => (
          <div
            key={issue.slug}
            className="flex flex-wrap items-center justify-between gap-4 py-5"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2 py-0.5 text-[10px] uppercase tracking-widest ${
                    issue.status === 'published'
                      ? 'bg-forest text-ivory'
                      : 'bg-charcoal/10 text-charcoal'
                  }`}
                >
                  {issue.status}
                </span>
                {issue.featured && (
                  <span className="px-2 py-0.5 text-[10px] uppercase tracking-widest border border-gold text-gold">
                    Featured
                  </span>
                )}
                <span className="text-[11px] uppercase tracking-ultra text-stone">
                  {issue.category}
                </span>
              </div>
              <p className="mt-2 truncate font-display text-xl">{issue.title}</p>
              <p className="mt-1 text-xs text-stone">
                {issue.date} · {issue.readMinutes} min read
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setEditing(issue)}
                className="border border-charcoal/20 px-4 py-2 text-[11px] uppercase tracking-widest hover:bg-forest hover:text-ivory"
              >
                Edit
              </button>
              <button
                onClick={() => deleteIssue(issue.slug)}
                aria-label="Delete issue"
                className="grid h-9 w-9 place-items-center border border-charcoal/20 text-stone hover:border-terra hover:text-terra"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
        {issues.length === 0 && (
          <p className="py-10 text-center text-stone">No issues yet.</p>
        )}
      </div>
    </div>
  );
}

function IssueEditor({
  issue,
  onSave,
  onBack,
}: {
  issue: NewsletterIssue;
  onSave: (next: NewsletterIssue) => void;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState<NewsletterIssue>(issue);
  const fileRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof NewsletterIssue>(key: K, value: NewsletterIssue[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set('image', String(reader.result));
    reader.readAsDataURL(file);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="text-[12px] uppercase tracking-widest text-stone hover:text-forest"
        >
          ← Back to Issues
        </button>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSave(draft)}
            className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-[12px] uppercase tracking-widest text-ivory hover:bg-forest-700"
          >
            <Save size={16} /> Save Issue
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <Input
            label="Title"
            value={draft.title}
            onChange={(v) => set('title', v)}
            placeholder="e.g. Reaching 500 More Children This Quarter"
          />
          <Input
            label="Subtitle"
            value={draft.subtitle ?? ''}
            onChange={(v) => set('subtitle', v)}
            placeholder="One-sentence summary shown under the headline"
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Input
              label="Category"
              value={draft.category}
              onChange={(v) => set('category', v)}
              placeholder="Updates · Perspective · Safeguarding"
            />
            <Input
              label="Date"
              type="date"
              value={draft.date}
              onChange={(v) => set('date', v)}
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Input
              label="Read Time (minutes)"
              type="number"
              value={String(draft.readMinutes)}
              onChange={(v) => set('readMinutes', Number(v) || 1)}
            />
            <Input
              label="Slug (URL)"
              value={draft.slug}
              onChange={(v) => set('slug', slugify(v))}
            />
          </div>
          <TextArea
            label="Excerpt (preview card text)"
            value={draft.excerpt}
            onChange={(v) => set('excerpt', v)}
            rows={3}
          />

          <div>
            <label className="block text-[11px] uppercase tracking-ultra text-stone">
              Cover Image URL
            </label>
            <div className="mt-2 flex gap-3">
              <input
                value={draft.image}
                onChange={(e) => set('image', e.target.value)}
                className="flex-1 border-b border-charcoal/20 bg-transparent py-3 outline-hidden focus:border-forest"
              />
              <button
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2 text-[11px] uppercase tracking-widest hover:border-forest"
              >
                <ImagePlus size={14} /> Upload
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
            {draft.image && (
              <img
                src={draft.image}
                alt=""
                className="mt-4 h-40 w-full rounded object-cover"
              />
            )}
          </div>

          <Input
            label="Image Alt Text (accessibility)"
            value={draft.imageAlt}
            onChange={(v) => set('imageAlt', v)}
          />

          <div>
            <div className="flex items-center justify-between">
              <label className="text-[11px] uppercase tracking-ultra text-stone">
                Body Paragraphs
              </label>
              <button
                onClick={() => set('body', [...draft.body, ''])}
                className="text-[11px] uppercase tracking-widest text-forest hover:underline"
              >
                + Add paragraph
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {draft.body.map((para, i) => (
                <div key={i} className="flex gap-3">
                  <textarea
                    value={para}
                    rows={4}
                    onChange={(e) => {
                      const next = [...draft.body];
                      next[i] = e.target.value;
                      set('body', next);
                    }}
                    placeholder={`Paragraph ${i + 1}`}
                    className="w-full border border-charcoal/15 bg-white p-4 text-base leading-relaxed outline-hidden focus:border-forest"
                  />
                  <button
                    onClick={() =>
                      set('body', draft.body.filter((_, idx) => idx !== i))
                    }
                    className="shrink-0 self-start p-2 text-stone hover:text-terra"
                    aria-label="Remove paragraph"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <TextArea
            label="Pull Quote (optional)"
            value={draft.pullQuote ?? ''}
            onChange={(v) => set('pullQuote', v)}
            rows={2}
          />

          <div>
            <div className="flex items-center justify-between">
              <label className="text-[11px] uppercase tracking-ultra text-stone">
                Key Takeaways
              </label>
              <button
                onClick={() =>
                  set('takeaways', [...(draft.takeaways ?? []), ''])
                }
                className="text-[11px] uppercase tracking-widest text-forest hover:underline"
              >
                + Add takeaway
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {(draft.takeaways ?? []).map((t, i) => (
                <div key={i} className="flex gap-3">
                  <input
                    value={t}
                    onChange={(e) => {
                      const next = [...(draft.takeaways ?? [])];
                      next[i] = e.target.value;
                      set('takeaways', next);
                    }}
                    placeholder={`Takeaway ${i + 1}`}
                    className="flex-1 border-b border-charcoal/20 bg-transparent py-2 outline-hidden focus:border-forest"
                  />
                  <button
                    onClick={() =>
                      set(
                        'takeaways',
                        (draft.takeaways ?? []).filter((_, idx) => idx !== i)
                      )
                    }
                    className="p-2 text-stone hover:text-terra"
                    aria-label="Remove takeaway"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Input
              label="CTA Label"
              value={draft.ctaLabel ?? ''}
              onChange={(v) => set('ctaLabel', v)}
              placeholder="e.g. Become a Volunteer"
            />
            <Input
              label="CTA Link"
              value={draft.ctaUrl ?? ''}
              onChange={(v) => set('ctaUrl', v)}
              placeholder="/volunteer or https://..."
            />
          </div>
        </div>

        <aside className="space-y-8 lg:col-span-5">
          <div className="border border-charcoal/10 bg-white p-6">
            <p className="text-[11px] uppercase tracking-ultra text-forest">
              Publishing
            </p>
            <div className="mt-4 space-y-4">
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={draft.status === 'published'}
                  onChange={(e) =>
                    set('status', e.target.checked ? 'published' : 'draft')
                  }
                  className="h-4 w-4 accent-forest"
                />
                Publish to public site
              </label>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={!!draft.featured}
                  onChange={(e) => set('featured', e.target.checked)}
                  className="h-4 w-4 accent-forest"
                />
                Feature at top of News page
              </label>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={!!draft.isPlaceholder}
                  onChange={(e) => set('isPlaceholder', e.target.checked)}
                  className="h-4 w-4 accent-forest"
                />
                Mark as placeholder content
              </label>
            </div>
          </div>

          <div className="border border-charcoal/10 bg-ivory-200 p-6">
            <p className="text-[11px] uppercase tracking-ultra text-forest">
              Live Preview
            </p>
            <div className="mt-4">
              <img
                src={draft.image}
                alt=""
                className="aspect-[16/9] w-full rounded object-cover"
              />
              <p className="mt-4 text-[11px] uppercase tracking-ultra text-gold">
                {draft.category}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight">
                {draft.title || 'Untitled'}
              </h3>
              {draft.subtitle && (
                <p className="mt-2 text-sm text-stone">{draft.subtitle}</p>
              )}
              <p className="mt-4 text-xs text-stone">
                {draft.date} · {draft.readMinutes} min read
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ─────────────────────── PROJECTS MANAGER ─────────────────────── */

function ProjectsManager({
  projects,
  onChange,
}: {
  projects: Project[];
  onChange: (next: Project[]) => void;
}) {
  const [editing, setEditing] = useState<Project | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function createNew() {
    const p: Project = {
      slug: 'new-project-' + Date.now(),
      title: 'New Project',
      category: 'Education',
      status: 'Planned',
      location: 'Ado-Ekiti, Ekiti State',
      excerpt: '',
      objectives: [''],
      outcomes: [''],
      image: '/assets/community-students-wide.jpg',
      imageAlt: '',
      isIllustrative: false,
    };
    onChange([p, ...projects]);
    setEditing(p);
  }

  function saveProject(updated: Project) {
    const normalized = {
      ...updated,
      slug: updated.slug || slugify(updated.title),
    };
    onChange(projects.map((p) => (p.slug === editing?.slug ? normalized : p)));
    setEditing(normalized);
  }

  function deleteProject(slug: string) {
    if (!confirm('Delete this project?')) return;
    onChange(projects.filter((p) => p.slug !== slug));
    if (editing?.slug === slug) setEditing(null);
  }

  if (editing) {
    return (
      <div>
        <button
          onClick={() => setEditing(null)}
          className="text-[12px] uppercase tracking-widest text-stone hover:text-forest"
        >
          ← Back to Projects
        </button>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <Input
              label="Title"
              value={editing.title}
              onChange={(v) => setEditing({ ...editing, title: v })}
            />
            <div className="grid gap-6 md:grid-cols-2">
              <Select
                label="Category"
                value={editing.category}
                onChange={(v) =>
                  setEditing({ ...editing, category: v as Project['category'] })
                }
                options={[
                  'Care',
                  'Education',
                  'Health',
                  'Family',
                  'Mentorship',
                  'Transition',
                ]}
              />
              <Select
                label="Status"
                value={editing.status}
                onChange={(v) =>
                  setEditing({ ...editing, status: v as Project['status'] })
                }
                options={['Planned', 'Ongoing', 'Completed']}
              />
            </div>
            <Input
              label="Location"
              value={editing.location}
              onChange={(v) => setEditing({ ...editing, location: v })}
            />
            <TextArea
              label="Excerpt"
              value={editing.excerpt}
              onChange={(v) => setEditing({ ...editing, excerpt: v })}
              rows={3}
            />
            <div>
              <label className="text-[11px] uppercase tracking-ultra text-stone">
                Image
              </label>
              <div className="mt-2 flex gap-3">
                <input
                  value={editing.image}
                  onChange={(e) =>
                    setEditing({ ...editing, image: e.target.value })
                  }
                  className="flex-1 border-b border-charcoal/20 bg-transparent py-3 outline-hidden focus:border-forest"
                />
                <button
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2 text-[11px] uppercase tracking-widest"
                >
                  <ImagePlus size={14} /> Upload
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const r = new FileReader();
                    r.onload = () =>
                      setEditing({ ...editing, image: String(r.result) });
                    r.readAsDataURL(f);
                  }}
                  className="hidden"
                />
              </div>
              {editing.image && (
                <img
                  src={editing.image}
                  alt=""
                  className="mt-4 h-40 w-full rounded object-cover"
                />
              )}
            </div>
            <Input
              label="Image Alt Text"
              value={editing.imageAlt}
              onChange={(v) => setEditing({ ...editing, imageAlt: v })}
            />
            <ListEditor
              label="Objectives"
              items={editing.objectives}
              onChange={(items) =>
                setEditing({ ...editing, objectives: items })
              }
            />
            <ListEditor
              label="Expected Outcomes"
              items={editing.outcomes}
              onChange={(items) => setEditing({ ...editing, outcomes: items })}
            />
          </div>
          <aside className="lg:col-span-4">
            <button
              onClick={() => saveProject(editing)}
              className="w-full inline-flex items-center justify-center gap-2 bg-forest px-6 py-4 text-[12px] uppercase tracking-widest text-ivory hover:bg-forest-700"
            >
              <Save size={16} /> Save Project
            </button>
            <label className="mt-6 flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={editing.isIllustrative}
                onChange={(e) =>
                  setEditing({ ...editing, isIllustrative: e.target.checked })
                }
                className="h-4 w-4 accent-forest"
              />
              Mark as illustrative placeholder
            </label>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl">Projects</h2>
          <p className="mt-2 text-sm text-stone">
            Manage programmes shown on the public site.
          </p>
        </div>
        <button
          onClick={createNew}
          className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-[12px] uppercase tracking-widest text-ivory hover:bg-forest-700"
        >
          <Plus size={16} /> New Project
        </button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div
            key={p.slug}
            className="border border-charcoal/10 bg-white p-5"
          >
            <img
              src={p.image}
              alt=""
              className="aspect-[16/10] w-full rounded object-cover"
            />
            <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-ultra">
              <span className="text-gold">{p.category}</span>
              <span>·</span>
              <span className="text-stone">{p.status}</span>
            </div>
            <h3 className="mt-2 font-display text-xl leading-tight">
              {p.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-stone">{p.excerpt}</p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setEditing(p)}
                className="flex-1 border border-charcoal/20 py-2 text-[11px] uppercase tracking-widest hover:bg-forest hover:text-ivory"
              >
                Edit
              </button>
              <button
                onClick={() => deleteProject(p.slug)}
                className="grid h-9 w-9 place-items-center border border-charcoal/20 text-stone hover:border-terra hover:text-terra"
                aria-label="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────── IMPACT MANAGER ─────────────────────── */

function ImpactManager({
  impact,
  onChange,
}: {
  impact: Impact[];
  onChange: (next: Impact[]) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl">Impact Numbers</h2>
      <p className="mt-2 text-sm text-stone">
        These feed the animated counters on the homepage.
      </p>
      <div className="mt-10 space-y-6">
        {impact.map((stat, i) => (
          <div
            key={i}
            className="grid gap-4 border-b border-charcoal/10 pb-6 md:grid-cols-12"
          >
            <div className="md:col-span-5">
              <Input
                label="Label"
                value={stat.label}
                onChange={(v) => {
                  const next = [...impact];
                  next[i] = { ...stat, label: v };
                  onChange(next);
                }}
              />
            </div>
            <div className="md:col-span-3">
              <Input
                label="Value"
                type="number"
                value={String(stat.value ?? 0)}
                onChange={(v) => {
                  const next = [...impact];
                  next[i] = { ...stat, value: Number(v) || 0 };
                  onChange(next);
                }}
              />
            </div>
            <div className="md:col-span-2">
              <Input
                label="Prefix"
                value={stat.prefix ?? ''}
                onChange={(v) => {
                  const next = [...impact];
                  next[i] = { ...stat, prefix: v };
                  onChange(next);
                }}
              />
            </div>
            <div className="md:col-span-2">
              <Input
                label="Suffix"
                value={stat.suffix ?? ''}
                onChange={(v) => {
                  const next = [...impact];
                  next[i] = { ...stat, suffix: v };
                  onChange(next);
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────── BACKUP MANAGER ─────────────────────── */

function BackupManager() {
  const [status, setStatus] = useState<string>('');
  const fileRef = useRef<HTMLInputElement>(null);

  function download() {
    const blob = new Blob([exportCMS()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `marys-haven-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Backup downloaded.');
  }

  function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importCMS(String(reader.result));
        setStatus('Backup imported successfully. Reloading…');
        setTimeout(() => window.location.reload(), 800);
      } catch {
        setStatus('Failed to import — invalid JSON.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <h2 className="font-display text-3xl">Backup &amp; Restore</h2>
      <p className="mt-2 max-w-2xl text-sm text-stone">
        All CMS data is stored in your browser's local storage. Use export to
        back it up or move it to another device. To go live across many
        admins, replace{' '}
        <code className="bg-charcoal/10 px-1">src/lib/store.ts</code> with
        Supabase, Firebase, or a headless CMS — the rest of the site will keep
        working unchanged.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <button
          onClick={download}
          className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-[12px] uppercase tracking-widest text-ivory hover:bg-forest-700"
        >
          <Download size={16} /> Export Backup
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-2 border border-forest px-6 py-3 text-[12px] uppercase tracking-widest text-forest hover:bg-forest hover:text-ivory"
        >
          <Upload size={16} /> Import Backup
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          onChange={upload}
          className="hidden"
        />
        <button
          onClick={() => {
            if (confirm('Reset all CMS content to the original defaults?')) {
              resetCMS();
              window.location.reload();
            }
          }}
          className="inline-flex items-center gap-2 border border-terra px-6 py-3 text-[12px] uppercase tracking-widest text-terra hover:bg-terra hover:text-ivory"
        >
          <RotateCcw size={16} /> Reset to Defaults
        </button>
      </div>
      {status && <p className="mt-6 text-sm text-forest">{status}</p>}
    </div>
  );
}

/* ─────────────────────── SHARED INPUTS ─────────────────────── */

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-ultra text-stone">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-ultra text-stone">
        {label}
      </label>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border border-charcoal/15 bg-white p-4 text-base leading-relaxed outline-hidden focus:border-forest"
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-ultra text-stone">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function ListEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-[11px] uppercase tracking-ultra text-stone">
          {label}
        </label>
        <button
          onClick={() => onChange([...items, ''])}
          className="text-[11px] uppercase tracking-widest text-forest hover:underline"
        >
          + Add
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex gap-3">
            <input
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                onChange(next);
              }}
              className="flex-1 border-b border-charcoal/20 bg-transparent py-2 outline-hidden focus:border-forest"
            />
            <button
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="p-2 text-stone hover:text-terra"
              aria-label="Remove item"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}